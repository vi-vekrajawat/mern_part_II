// import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
// import { View, Text, Button, Platform, FlatList } from 'react-native';
// import * as Location from 'expo-location';
// import { router } from 'expo-router';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useAuth } from '@/contexts/auth';
// import { apiFetch } from '@/constants/api';

// type Coordinates = {
//   latitude: number;
//   longitude: number;
//   accuracy?: number | null;
// };

// const STORAGE_KEYS = {
//   attendance: '@myapp:attendance',
// };

// type AttendanceRecord = {
//   userId: string;
//   checkIns: { at: string; coords?: Coordinates }[];
//   checkOuts: { at: string; coords?: Coordinates }[];
// };

// export default function AttendanceScreen() {
//   const { user, signOut } = useAuth();
//   const [permissionStatus, setPermissionStatus] = useState<string | null>(null);
//   const [coords, setCoords] = useState<Coordinates | null>(null);
//   const watchRef = useRef<Location.LocationSubscription | null>(null);
//   const webWatchIdRef = useRef<number | null>(null);
//   const [isWatching, setIsWatching] = useState(false);
//   const [isCheckingIn, setIsCheckingIn] = useState(false);
//   const [isCheckedIn, setIsCheckedIn] = useState(false);
//   const [showList, setShowList] = useState(false);
//   const [range, setRange] = useState<'week' | 'month' | 'year'>('week');
//   const [records, setRecords] = useState<Record<string, AttendanceRecord>>({});
//   const [address, setAddress] = useState<string>('');
//   const [errorText, setErrorText] = useState<string>('');
//   const [isLoadingLocation, setIsLoadingLocation] = useState(false);
//   const lastGeocodeRef = useRef<{ lat: number; lng: number; at: number } | null>(null);

//   // Check HTTPS/localhost requirement for web
//   const isSecureContext = useMemo(() => {
//     if (Platform.OS !== 'web') return true;
//     if (typeof window === 'undefined') return true;
//     const protocol = window.location.protocol;
//     const hostname = window.location.hostname;
//     const isHttps = protocol === 'https:';
//     const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
//     return isHttps || isLocalhost;
//   }, []);

//   const formatCoords = (c: Coordinates | null) =>
//     c ? `${c.latitude.toFixed(4)}, ${c.longitude.toFixed(4)}` : '';

//   const formatAddressParts = (r: Location.LocationGeocodedAddress) => {
//     const parts = [
//       r.name || r.street,
//       (r.district as any) || r.subregion,
//       r.city || r.region,
//     ].filter(Boolean) as string[];
//     return parts.join(', ');
//   };

//   useEffect(() => {
//     const ask = async () => {
//       console.log('=== GEOLOCATION DEBUG START ===');
//       console.log('Platform:', Platform.OS);
      
//       if (Platform.OS === 'web') {
//         // Extensive web debugging
//         console.log('=== WEB GEOLOCATION CHECK ===');
//         if (typeof window !== 'undefined') {
//           console.log('Current URL:', window.location.href);
//           console.log('Protocol:', window.location.protocol);
//           console.log('Hostname:', window.location.hostname);
//           console.log('Is HTTPS:', window.location.protocol === 'https:');
//           console.log('Is localhost:', window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
//           console.log('User Agent:', navigator.userAgent);
//         }
//         console.log('Has navigator:', typeof navigator !== 'undefined');
//         console.log('Has geolocation:', 'geolocation' in navigator);
//         console.log('Is secure context:', isSecureContext);
        
//         // Check HTTPS/localhost requirement
//         if (!isSecureContext) {
//           const msg = 'Geolocation requires HTTPS. Please access via https:// or http://localhost';
//           console.error('❌ SECURITY CHECK FAILED:', msg);
//           setErrorText(msg);
//           setPermissionStatus('unsupported');
//           return;
//         }
        
//         // Web: use native navigator.geolocation (requires HTTPS or localhost)
//         if (!('geolocation' in navigator)) {
//           console.error('❌ Geolocation not supported');
//           setErrorText('Geolocation is not supported by your browser');
//           setPermissionStatus('unsupported');
//           return;
//         }
        
//         console.log('✅ Starting getCurrentPosition...');
//         setIsLoadingLocation(true);
//         setPermissionStatus('prompt');
        
//         navigator.geolocation.getCurrentPosition(
//           (pos) => {
//             console.log('✅ getCurrentPosition SUCCESS');
//             console.log('Position:', {
//               lat: pos.coords.latitude,
//               lng: pos.coords.longitude,
//               accuracy: pos.coords.accuracy,
//             });
//             setCoords({
//               latitude: pos.coords.latitude,
//               longitude: pos.coords.longitude,
//               accuracy: pos.coords.accuracy ?? null,
//             });
//             setErrorText('');
//             setPermissionStatus('granted');
//             setIsLoadingLocation(false);
//             if (user) {
//               console.log('User logged in, starting watch...');
//               startWatching();
//             }
//           },
//           (err) => {
//             console.error('❌ getCurrentPosition ERROR');
//             console.error('Error code:', err.code);
//             console.error('Error message:', err.message);
//             const msg = err.code === 1
//               ? 'Location permission denied'
//               : err.code === 2
//               ? 'Location unavailable'
//               : err.code === 3
//               ? 'Location timeout - please try again'
//               : `Failed to get location: ${err.message}`;
//             console.error('Display message:', msg);
//             setErrorText(msg);
//             setPermissionStatus('denied');
//             setIsLoadingLocation(false);
//           },
//           { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
//         );
//         return;
//       }
      
//       // Native: keep Expo Location flow
//       console.log('=== NATIVE GEOLOCATION ===');
//       console.log('Requesting foreground permissions...');
//       setIsLoadingLocation(true);
//       const { status } = await Location.requestForegroundPermissionsAsync();
//       console.log('Permission status:', status);
//       setPermissionStatus(status);
      
//       if (status === 'granted') {
//         console.log('✅ Permission granted, getting position...');
//         try {
//           const last = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.BestForNavigation });
//           console.log('✅ Position obtained:', {
//             lat: last.coords.latitude,
//             lng: last.coords.longitude,
//             accuracy: last.coords.accuracy,
//           });
//           setCoords({
//             latitude: last.coords.latitude,
//             longitude: last.coords.longitude,
//             accuracy: last.coords.accuracy,
//           });
//           setErrorText('');
//           setIsLoadingLocation(false);
//           if (user) {
//             console.log('User logged in, starting watch...');
//             startWatching();
//           }
//         } catch (e) {
//           console.error('❌ getCurrentPositionAsync error:', e);
//           setErrorText('Failed to get location');
//           setIsLoadingLocation(false);
//         }
//       } else if (status === 'denied') {
//         console.error('❌ Permission denied');
//         setErrorText('Location permission denied');
//         setIsLoadingLocation(false);
//       } else {
//         console.warn('⚠️ Permission status:', status);
//         setIsLoadingLocation(false);
//       }
//       console.log('=== GEOLOCATION DEBUG END ===');
//     };
//     ask();

//     const load = async () => {
//       if (!user) return;
//       await refreshRecords();
//     };
//     load();
//     return () => {
//       if (Platform.OS === 'web') {
//         if (webWatchIdRef.current != null) {
//           try { navigator.geolocation.clearWatch(webWatchIdRef.current); } catch {}
//           webWatchIdRef.current = null;
//         }
//       } else {
//         if (watchRef.current) {
//           try { watchRef.current.remove(); } catch {}
//           watchRef.current = null;
//         }
//       }
//     };
//   }, []);

//   // Reverse geocode when coords change (limit by distance/time)
//   useEffect(() => {
//     const resolveAddress = async () => {
//       if (!coords) return;
//       const now = Date.now();
//       const last = lastGeocodeRef.current;
//       const dist = last
//         ? Math.hypot(coords.latitude - last.lat, coords.longitude - last.lng)
//         : Infinity;
//       if (last && dist < 0.0005 && now - last.at < 30000) {
//         return;
//       }
//       try {
//         const results = await Location.reverseGeocodeAsync({ latitude: coords.latitude, longitude: coords.longitude });
//         if (results && results.length > 0) {
//           const r = results[0];
//           const formatted = formatAddressParts(r);
//           if (formatted) {
//             setAddress(formatted);
//             lastGeocodeRef.current = { lat: coords.latitude, lng: coords.longitude, at: now };
//             return;
//           }
//         }
//       } catch {}

//       if (Platform.OS === 'web') {
//         try {
//           const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`;
//           const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
//           const data = await res.json();
//           const addr = data?.address || {};
//           const parts = [addr.amenity || addr.building || addr.neighbourhood || addr.suburb, addr.road, addr.city || addr.town || addr.village || addr.state]
//             .filter(Boolean)
//             .join(', ');
//           if (parts) {
//             setAddress(parts);
//             lastGeocodeRef.current = { lat: coords.latitude, lng: coords.longitude, at: now };
//             return;
//           }
//         } catch {}
//       }

//       setAddress(formatCoords(coords));
//       lastGeocodeRef.current = { lat: coords.latitude, lng: coords.longitude, at: now };
//     };
//     resolveAddress();
//   }, [coords]);

//   const stopWatching = useCallback(() => {
//     if (Platform.OS === 'web') {
//       if (webWatchIdRef.current != null) {
//         try { navigator.geolocation.clearWatch(webWatchIdRef.current); } catch {}
//         webWatchIdRef.current = null;
//       }
//     } else {
//       if (watchRef.current) {
//         try { watchRef.current.remove(); } catch {}
//         watchRef.current = null;
//       }
//     }
//     setIsWatching(false);
//   }, []);

//   const startWatching = useCallback(async () => {
//     console.log('=== startWatching called ===');
//     console.log('isWatching:', isWatching);
//     if (isWatching) {
//       console.log('⚠️ Already watching, skipping');
//       return;
//     }
    
//     if (Platform.OS === 'web') {
//       console.log('=== WEB: Starting watch ===');
//       if (!('geolocation' in navigator)) {
//         console.error('❌ Geolocation not available');
//         setErrorText('Geolocation is not supported by your browser');
//         return;
//       }
//       // First get a one-shot fix to trigger permission prompt
//       console.log('Getting initial position for watch...');
//       await new Promise<void>((resolve) => {
//         navigator.geolocation.getCurrentPosition(
//           (pos) => {
//             console.log('✅ Initial position for watch:', { lat: pos.coords.latitude, lng: pos.coords.longitude });
//             setCoords({
//               latitude: pos.coords.latitude,
//               longitude: pos.coords.longitude,
//               accuracy: pos.coords.accuracy ?? null,
//             });
//             setErrorText('');
//             resolve();
//           },
//           (err) => {
//             console.error('❌ Initial position error:', err.code, err.message);
//             const msg = err.code === 1
//               ? 'Location permission denied'
//               : err.code === 2
//               ? 'Location unavailable'
//               : err.code === 3
//               ? 'Location timeout - please try again'
//               : 'Failed to get location';
//             setErrorText(msg);
//             resolve();
//           },
//           { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
//         );
//       });
//       console.log('Starting watchPosition...');
//       const id = navigator.geolocation.watchPosition(
//         (pos) => {
//           console.log('📍 watchPosition update:', { lat: pos.coords.latitude, lng: pos.coords.longitude });
//           setCoords({
//             latitude: pos.coords.latitude,
//             longitude: pos.coords.longitude,
//             accuracy: pos.coords.accuracy ?? null,
//           });
//           setErrorText('');
//         },
//         (err) => {
//           console.error('❌ watchPosition error:', err.code, err.message);
//           const msg = err.code === 1
//             ? 'Location permission denied'
//             : err.code === 2
//             ? 'Location unavailable'
//             : err.code === 3
//             ? 'Location timeout - please try again'
//             : 'Failed to get location';
//           setErrorText(msg);
//         },
//         { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
//       );
//       webWatchIdRef.current = id as unknown as number;
//       console.log('✅ Watch started with ID:', id);
//     } else {
//       console.log('=== NATIVE: Starting watch ===');
//       if (permissionStatus !== 'granted') {
//         console.log('Permission not granted, requesting...');
//         const { status } = await Location.requestForegroundPermissionsAsync();
//         console.log('New permission status:', status);
//         setPermissionStatus(status);
//         if (status !== 'granted') {
//           console.error('❌ Permission denied');
//           setErrorText('Location permission denied');
//           return;
//         }
//       }
//       console.log('Starting watchPositionAsync...');
//       const sub = await Location.watchPositionAsync(
//         {
//           accuracy: Location.Accuracy.BestForNavigation,
//           timeInterval: 1000,
//           distanceInterval: 0,
//         },
//         (loc) => {
//           console.log('📍 watchPositionAsync update:', { lat: loc.coords.latitude, lng: loc.coords.longitude });
//           setCoords({
//             latitude: loc.coords.latitude,
//             longitude: loc.coords.longitude,
//             accuracy: loc.coords.accuracy,
//           });
//           setErrorText('');
//         },
//       );
//       watchRef.current = sub;
//       console.log('✅ Watch subscription created');
//     }
//     setIsWatching(true);
//     console.log('=== startWatching complete ===');
//   }, [isWatching, permissionStatus]);

//   const refreshLocation = async () => {
//     console.log('=== refreshLocation called ===');
//     setIsLoadingLocation(true);
//     setErrorText('');
    
//     if (Platform.OS === 'web') {
//       if (!('geolocation' in navigator)) {
//         console.error('❌ Geolocation not available');
//         setErrorText('Geolocation is not supported by your browser');
//         setIsLoadingLocation(false);
//         return;
//       }
//       console.log('Refreshing location via getCurrentPosition...');
//       navigator.geolocation.getCurrentPosition(
//         (pos) => {
//           console.log('✅ refreshLocation SUCCESS:', { lat: pos.coords.latitude, lng: pos.coords.longitude });
//           setCoords({
//             latitude: pos.coords.latitude,
//             longitude: pos.coords.longitude,
//             accuracy: pos.coords.accuracy ?? null,
//           });
//           setErrorText('');
//           setIsLoadingLocation(false);
//         },
//         (err) => {
//           console.error('❌ refreshLocation ERROR:', err.code, err.message);
//           const msg = err.code === 1
//             ? 'Location permission denied'
//             : err.code === 2
//             ? 'Location unavailable'
//             : err.code === 3
//             ? 'Location timeout - please try again'
//             : 'Failed to get location';
//           setErrorText(msg);
//           setIsLoadingLocation(false);
//         },
//         { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
//       );
//       return;
//     }
//     console.log('Refreshing location via Expo Location...');
//     try {
//       const fix = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.BestForNavigation });
//       console.log('✅ refreshLocation SUCCESS:', { lat: fix.coords.latitude, lng: fix.coords.longitude });
//       setCoords({ latitude: fix.coords.latitude, longitude: fix.coords.longitude, accuracy: fix.coords.accuracy });
//       setErrorText('');
//       setIsLoadingLocation(false);
//     } catch (e) {
//       console.error('❌ refreshLocation ERROR:', e);
//       setErrorText('Failed to get location');
//       setIsLoadingLocation(false);
//     }
//   };

//   // React to user login/logout to start/stop watching and refresh list
//   useEffect(() => {
//     const sync = async () => {
//       if (user) {
//         await refreshRecords();
//         if (permissionStatus === 'granted' && !isWatching) {
//           await startWatching();
//         }
//       } else if (isWatching) {
//         stopWatching();
//       }
//     };
//     sync();
//   }, [user, permissionStatus, isWatching, startWatching, stopWatching]);

//   const refreshRecords = async () => {
//     if (!user) return;
//     const token = await AsyncStorage.getItem('@myapp:token');
//     const now = new Date();
//     const start = new Date(now);
//     if (range === 'week') {
//       start.setDate(now.getDate() - 6);
//     } else if (range === 'month') {
//       start.setMonth(now.getMonth(), 1);
//       start.setHours(0,0,0,0);
//     } else if (range === 'year') {
//       start.setFullYear(now.getFullYear(), 0, 1);
//       start.setHours(0,0,0,0);
//     }
//     const params = `?from=${start.toISOString()}&to=${now.toISOString()}`;
//     try {
//       setErrorText('');
//       const data = await apiFetch(`/attendance/my${params}`, { headers: { Authorization: `Bearer ${token}` } });
//     // Transform server flat records to local grouped structure
//     const grouped: AttendanceRecord = { userId: user.id, checkIns: [], checkOuts: [] };
//     (data.records as Array<any>).forEach((r) => {
//       const coords = r.coords ? { latitude: r.coords.latitude, longitude: r.coords.longitude } : undefined;
//       if (r.type === 'in') grouped.checkIns.push({ at: r.at, coords });
//       if (r.type === 'out') grouped.checkOuts.push({ at: r.at, coords });
//     });
//     setRecords({ [user.id]: grouped });
//     setIsCheckedIn(grouped.checkIns.length > grouped.checkOuts.length);
//     } catch (e: any) {
//       const msg = e?.message || 'Failed to load attendance';
//       setErrorText(msg);
//       if (/401|unauthorized/i.test(msg)) {
//         try { await signOut(); } catch {}
//       }
//     }
//   };

//   const checkIn = async () => {
//     if (!user) return;
//     setIsCheckingIn(true);
//     try {
//       const token = await AsyncStorage.getItem('@myapp:token');
//       await apiFetch('/attendance/check-in', {
//         method: 'POST',
//         headers: { Authorization: `Bearer ${token}` },
//         body: JSON.stringify({ latitude: coords?.latitude, longitude: coords?.longitude }),
//       });
//       await refreshRecords();
//     } finally {
//       setIsCheckingIn(false);
//     }
//   };

//   const checkOut = async () => {
//     if (!user) return;
//     try {
//       const token = await AsyncStorage.getItem('@myapp:token');
//       await apiFetch('/attendance/check-out', {
//         method: 'POST',
//         headers: { Authorization: `Bearer ${token}` },
//         body: JSON.stringify({ latitude: coords?.latitude, longitude: coords?.longitude }),
//       });
//       await refreshRecords();
//     } catch (e: any) {
//       setErrorText(e?.message || 'Failed to check out');
//     }
//   };

//   const myRecords: AttendanceRecord | null = useMemo(() => {
//     if (!user) return null;
//     return records[user.id] ?? null;
//   }, [records, user]);

//   const daysInRange = useMemo(() => {
//     const out: { iso: string; date: Date }[] = [];
//     const now = new Date();
//     const start = new Date(now);
//     if (range === 'week') start.setDate(now.getDate() - 6);
//     if (range === 'month') start.setMonth(now.getMonth(), 1);
//     if (range === 'year') start.setFullYear(now.getFullYear(), 0, 1);
//     start.setHours(0,0,0,0);
//     const cursor = new Date(start);
//     while (cursor <= now) {
//       const d = new Date(cursor);
//       out.push({ iso: d.toISOString().slice(0,10), date: d });
//       cursor.setDate(cursor.getDate() + 1);
//     }
//     return out;
//   }, [range]);

//   const tableRows = useMemo(() => {
//     if (!myRecords) return [];
//     const byDay = new Map<string, { in?: string; out?: string; coordsIn?: Coordinates; coordsOut?: Coordinates }>();
//     myRecords.checkIns.forEach((e) => {
//       const day = e.at.slice(0,10);
//       const row = byDay.get(day) || {};
//       row.in = e.at;
//       row.coordsIn = e.coords;
//       byDay.set(day, row);
//     });
//     myRecords.checkOuts.forEach((e) => {
//       const day = e.at.slice(0,10);
//       const row = byDay.get(day) || {};
//       row.out = e.at;
//       row.coordsOut = e.coords;
//       byDay.set(day, row);
//     });
//     return daysInRange.map(({ iso, date }) => {
//       const d = byDay.get(iso) || {};
//       const dayName = date.toLocaleDateString(undefined, { weekday: 'short' });
//       return {
//         key: iso,
//         dateStr: date.toLocaleDateString(),
//         dayName,
//         inTime: d.in ? new Date(d.in).toLocaleTimeString() : '—',
//         outTime: d.out ? new Date(d.out).toLocaleTimeString() : '—',
//         coordsIn: d.coordsIn ? `(${d.coordsIn.latitude.toFixed(4)}, ${d.coordsIn.longitude.toFixed(4)})` : '',
//         coordsOut: d.coordsOut ? `(${d.coordsOut.latitude.toFixed(4)}, ${d.coordsOut.longitude.toFixed(4)})` : '',
//         present: Boolean(d.in || d.out),
//       };
//     });
//   }, [myRecords, daysInRange]);

//   const progressPct = useMemo(() => {
//     if (tableRows.length === 0) return 0;
//     const present = tableRows.filter((r) => r.present).length;
//     return Math.round((present / tableRows.length) * 100);
//   }, [tableRows]);

//   const lastEventText = useMemo(() => {
//     if (!myRecords) return '—';
//     const lastCheckIn = myRecords.checkIns[myRecords.checkIns.length - 1];
//     const lastCheckOut = myRecords.checkOuts[myRecords.checkOuts.length - 1];
//     const fmt = (iso?: string) => (iso ? new Date(iso).toLocaleString() : '—');
//     const lastIn = lastCheckIn?.at;
//     const lastOut = lastCheckOut?.at;
//     return `Last In: ${fmt(lastIn)} | Last Out: ${fmt(lastOut)}`;
//   }, [myRecords]);

//   // Log when coords change
//   useEffect(() => {
//     if (coords) {
//       console.log('📍 Coords updated:', { lat: coords.latitude, lng: coords.longitude, accuracy: coords.accuracy });
//     } else {
//       console.log('📍 Coords cleared');
//     }
//   }, [coords]);

//   return (
//     <View style={{ flex: 1, padding: 20, gap: 16, justifyContent: 'center' }}>
//       {!user ? (
//         <Text style={{ textAlign: 'center', fontSize: 16 }}>Please login to use attendance.</Text>
//       ) : (
//         <>
//           <Text style={{ fontSize: 22, fontWeight: 'bold', textAlign: 'center' }}>Attendance</Text>
//           {Platform.OS === 'web' && !isSecureContext && (
//             <Text style={{ textAlign: 'center', color: 'orange', backgroundColor: '#fff3cd', padding: 10, borderRadius: 5, marginBottom: 10 }}>
//               ⚠️ Geolocation requires HTTPS. Please access via https:// or http://localhost
//             </Text>
//           )}
//           {isLoadingLocation ? (
//             <Text style={{ textAlign: 'center', color: 'blue', marginBottom: 6 }}>Getting your location...</Text>
//           ) : (
//             <Text style={{ textAlign: 'center', marginBottom: 6 }}>{address || formatCoords(coords) || 'No location yet'}</Text>
//           )}
//           <Text style={{ textAlign: 'center' }}>{lastEventText}</Text>
//           {!!errorText && <Text style={{ textAlign: 'center', color: 'red', backgroundColor: '#ffebee', padding: 10, borderRadius: 5, marginBottom: 10 }}>{errorText}</Text>}
//           <View style={{ gap: 10 }}>
//             <Button title={isLoadingLocation ? 'Getting Location...' : 'Refresh Location'} onPress={refreshLocation} disabled={isLoadingLocation} />
//             <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8 }}>
//               <Button title={`Week${range==='week'?' ✓':''}`} onPress={async () => { setRange('week'); await refreshRecords(); }} />
//               <Button title={`Month${range==='month'?' ✓':''}`} onPress={async () => { setRange('month'); await refreshRecords(); }} />
//               <Button title={`Year${range==='year'?' ✓':''}`} onPress={async () => { setRange('year'); await refreshRecords(); }} />
//             </View>
//             <Text style={{ textAlign: 'center' }}>Progress: {progressPct}%</Text>
//             <Button title={isCheckingIn ? 'Checking In...' : 'Check In'} onPress={checkIn} disabled={isCheckingIn || isCheckedIn} />
//             <Button title="Check Out" onPress={checkOut} disabled={!isCheckedIn} />
//             <Button title={showList ? 'Hide My Attendance' : 'Show My Attendance'} onPress={async () => { setShowList((v) => !v); if (!showList) await refreshRecords(); }} />
//             <Button title="Logout" onPress={async () => { await signOut(); try { router.replace('/login'); } catch {} }} />
//           </View>
//           {showList && (
//             <View style={{ marginTop: 16 }}>
//               <Text style={{ fontWeight: 'bold', textAlign: 'center', marginBottom: 8 }}>My Attendance</Text>
//               <View style={{ flexDirection: 'row', paddingVertical: 6 }}>
//                 <Text style={{ flex: 2, fontWeight: 'bold', textAlign: 'center' }}>Date</Text>
//                 <Text style={{ flex: 1, fontWeight: 'bold', textAlign: 'center' }}>Day</Text>
//                 <Text style={{ flex: 2, fontWeight: 'bold', textAlign: 'center' }}>Check In</Text>
//                 <Text style={{ flex: 2, fontWeight: 'bold', textAlign: 'center' }}>Check Out</Text>
//                 <Text style={{ flex: 3, fontWeight: 'bold', textAlign: 'center' }}>Location</Text>
//               </View>
//               <FlatList
//                 data={tableRows}
//                 keyExtractor={(item) => item.key}
//                 renderItem={({ item }) => (
//                   <View style={{ flexDirection: 'row', paddingVertical: 6, borderTopWidth: 0.5, borderColor: '#ddd' }}>
//                     <Text style={{ flex: 2, textAlign: 'center' }}>{item.dateStr}</Text>
//                     <Text style={{ flex: 1, textAlign: 'center' }}>{item.dayName}</Text>
//                     <Text style={{ flex: 2, textAlign: 'center' }}>{item.inTime}</Text>
//                     <Text style={{ flex: 2, textAlign: 'center' }}>{item.outTime}</Text>
//                     <Text style={{ flex: 3, textAlign: 'center' }}>{item.coordsOut || item.coordsIn || '—'}</Text>
//                   </View>
//                 )}
//               />
//             </View>
//           )}
//         </>
//       )}
//     </View>
//   );
// }


import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { View, Text, Button, Platform, FlatList, ScrollView } from 'react-native';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '@/contexts/auth';
import { apiFetch } from '@/constants/api';

type Coordinates = {
  latitude: number;
  longitude: number;
  accuracy?: number | null;
};

type AttendanceRecord = {
  userId: string;
  checkIns: { at: string; coords?: Coordinates }[];
  checkOuts: { at: string; coords?: Coordinates }[];
};

export default function AttendanceScreen() {
  const { user, signOut } = useAuth();
  const [permissionStatus, setPermissionStatus] = useState<string | null>(null);
  const [coords, setCoords] = useState<Coordinates | null>(null);
  const watchRef = useRef<Location.LocationSubscription | null>(null);
  const webWatchIdRef = useRef<number | null>(null);
  const [isWatching, setIsWatching] = useState(false);
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [showList, setShowList] = useState(false);
  const [range, setRange] = useState<'week' | 'month' | 'year'>('week');
  const [records, setRecords] = useState<Record<string, AttendanceRecord>>({});
  const [address, setAddress] = useState<string>('');
  const [errorText, setErrorText] = useState<string>('');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const lastGeocodeRef = useRef<{ lat: number; lng: number; at: number } | null>(null);

  const isSecureContext = useMemo(() => {
    if (Platform.OS !== 'web') return true;
    if (typeof window === 'undefined') return true;
    const protocol = window.location.protocol;
    const hostname = window.location.hostname;
    const isHttps = protocol === 'https:';
    const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
    return isHttps || isLocalhost;
  }, []);

  const formatCoords = (c: Coordinates | null) =>
    c ? `${c.latitude.toFixed(4)}, ${c.longitude.toFixed(4)}` : '';

  const formatAddressParts = (r: Location.LocationGeocodedAddress) => {
    const parts = [
      r.name || r.street,
      (r.district as any) || r.subregion,
      r.city || r.region,
    ].filter(Boolean) as string[];
    return parts.join(', ');
  };

  useEffect(() => {
    const ask = async () => {
      if (Platform.OS === 'web') {
        if (!isSecureContext) {
          setErrorText('Geolocation requires HTTPS. Please access via https:// or http://localhost');
          setPermissionStatus('unsupported');
          return;
        }
        
        if (!('geolocation' in navigator)) {
          setErrorText('Geolocation is not supported by your browser');
          setPermissionStatus('unsupported');
          return;
        }
        
        setIsLoadingLocation(true);
        setPermissionStatus('prompt');
        
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            setCoords({
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
              accuracy: pos.coords.accuracy ?? null,
            });
            setErrorText('');
            setPermissionStatus('granted');
            setIsLoadingLocation(false);
            if (user) startWatching();
          },
          (err) => {
            const msg = err.code === 1
              ? 'Location permission denied'
              : err.code === 2
              ? 'Location unavailable'
              : err.code === 3
              ? 'Location timeout - trying again...'
              : 'Failed to get location';
            
            if (err.code !== 3) {
              setErrorText(msg);
              setPermissionStatus('denied');
            }
            setIsLoadingLocation(false);
            
            if (user && err.code === 3) {
              startWatching();
            }
          },
          { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 }
        );
        return;
      }
      
      setIsLoadingLocation(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(status);
      
      if (status === 'granted') {
        try {
          const last = await Location.getCurrentPositionAsync({ 
            accuracy: Location.Accuracy.BestForNavigation 
          });
          setCoords({
            latitude: last.coords.latitude,
            longitude: last.coords.longitude,
            accuracy: last.coords.accuracy,
          });
          setErrorText('');
          setIsLoadingLocation(false);
          if (user) startWatching();
        } catch (e) {
          setErrorText('Failed to get location');
          setIsLoadingLocation(false);
        }
      } else if (status === 'denied') {
        setErrorText('Location permission denied');
        setIsLoadingLocation(false);
      } else {
        setIsLoadingLocation(false);
      }
    };
    ask();

    const load = async () => {
      if (!user) return;
      await refreshRecords();
    };
    load();

    return () => {
      if (Platform.OS === 'web') {
        if (webWatchIdRef.current != null) {
          try { navigator.geolocation.clearWatch(webWatchIdRef.current); } catch {}
          webWatchIdRef.current = null;
        }
      } else {
        if (watchRef.current) {
          try { watchRef.current.remove(); } catch {}
          watchRef.current = null;
        }
      }
    };
  }, []);

  useEffect(() => {
    const resolveAddress = async () => {
      if (!coords) return;
      const now = Date.now();
      const last = lastGeocodeRef.current;
      const dist = last
        ? Math.hypot(coords.latitude - last.lat, coords.longitude - last.lng)
        : Infinity;
      if (last && dist < 0.0005 && now - last.at < 30000) {
        return;
      }
      try {
        const results = await Location.reverseGeocodeAsync({ 
          latitude: coords.latitude, 
          longitude: coords.longitude 
        });
        if (results && results.length > 0) {
          const r = results[0];
          const formatted = formatAddressParts(r);
          if (formatted) {
            setAddress(formatted);
            lastGeocodeRef.current = { lat: coords.latitude, lng: coords.longitude, at: now };
            return;
          }
        }
      } catch {}

      if (Platform.OS === 'web') {
        try {
          const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`;
          const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
          const data = await res.json();
          const addr = data?.address || {};
          const parts = [
            addr.amenity || addr.building || addr.neighbourhood || addr.suburb, 
            addr.road, 
            addr.city || addr.town || addr.village || addr.state
          ].filter(Boolean).join(', ');
          if (parts) {
            setAddress(parts);
            lastGeocodeRef.current = { lat: coords.latitude, lng: coords.longitude, at: now };
            return;
          }
        } catch {}
      }

      setAddress(formatCoords(coords));
      lastGeocodeRef.current = { lat: coords.latitude, lng: coords.longitude, at: now };
    };
    resolveAddress();
  }, [coords]);

  const stopWatching = useCallback(() => {
    if (Platform.OS === 'web') {
      if (webWatchIdRef.current != null) {
        try { navigator.geolocation.clearWatch(webWatchIdRef.current); } catch {}
        webWatchIdRef.current = null;
      }
    } else {
      if (watchRef.current) {
        try { watchRef.current.remove(); } catch {}
        watchRef.current = null;
      }
    }
    setIsWatching(false);
  }, []);

  const startWatching = useCallback(async () => {
    if (isWatching) return;
    
    if (Platform.OS === 'web') {
      if (!('geolocation' in navigator)) {
        setErrorText('Geolocation is not supported by your browser');
        return;
      }

      const id = navigator.geolocation.watchPosition(
        (pos) => {
          setCoords({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy ?? null,
          });
          setErrorText('');
        },
        (err) => {
          if (err.code !== 3) {
            const msg = err.code === 1
              ? 'Location permission denied'
              : err.code === 2
              ? 'Location unavailable'
              : 'Location error';
            setErrorText(msg);
          }
        },
        { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 }
      );
      webWatchIdRef.current = id as unknown as number;
    } else {
      if (permissionStatus !== 'granted') {
        const { status } = await Location.requestForegroundPermissionsAsync();
        setPermissionStatus(status);
        if (status !== 'granted') {
          setErrorText('Location permission denied');
          return;
        }
      }
      const sub = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.BestForNavigation,
          timeInterval: 1000,
          distanceInterval: 0,
        },
        (loc) => {
          setCoords({
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            accuracy: loc.coords.accuracy,
          });
          setErrorText('');
        }
      );
      watchRef.current = sub;
    }
    setIsWatching(true);
  }, [isWatching, permissionStatus]);

  const refreshLocation = async () => {
    setIsLoadingLocation(true);
    setErrorText('');
    
    if (Platform.OS === 'web') {
      if (!('geolocation' in navigator)) {
        setErrorText('Geolocation is not supported by your browser');
        setIsLoadingLocation(false);
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy ?? null,
          });
          setErrorText('');
          setIsLoadingLocation(false);
        },
        (err) => {
          const msg = err.code === 1
            ? 'Location permission denied'
            : err.code === 2
            ? 'Location unavailable'
            : err.code === 3
            ? 'Location timeout - please try again'
            : 'Failed to get location';
          setErrorText(msg);
          setIsLoadingLocation(false);
        },
        { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 }
      );
      return;
    }
    try {
      const fix = await Location.getCurrentPositionAsync({ 
        accuracy: Location.Accuracy.BestForNavigation 
      });
      setCoords({ 
        latitude: fix.coords.latitude, 
        longitude: fix.coords.longitude, 
        accuracy: fix.coords.accuracy 
      });
      setErrorText('');
      setIsLoadingLocation(false);
    } catch (e) {
      setErrorText('Failed to get location');
      setIsLoadingLocation(false);
    }
  };

  useEffect(() => {
    const sync = async () => {
      if (user) {
        await refreshRecords();
        if (permissionStatus === 'granted' && !isWatching) {
          await startWatching();
        }
      } else if (isWatching) {
        stopWatching();
      }
    };
    sync();
  }, [user, permissionStatus, isWatching, startWatching, stopWatching]);

  const refreshRecords = async () => {
    if (!user) return;
    const token = await AsyncStorage.getItem('@myapp:token');
    const now = new Date();
    const start = new Date(now);
    if (range === 'week') {
      start.setDate(now.getDate() - 6);
    } else if (range === 'month') {
      start.setMonth(now.getMonth(), 1);
      start.setHours(0,0,0,0);
    } else if (range === 'year') {
      start.setFullYear(now.getFullYear(), 0, 1);
      start.setHours(0,0,0,0);
    }
    const params = `?from=${start.toISOString()}&to=${now.toISOString()}`;
    try {
      setErrorText('');
      const data = await apiFetch(`/attendance/my${params}`, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      const grouped: AttendanceRecord = { userId: user.id, checkIns: [], checkOuts: [] };
      (data.records as Array<any>).forEach((r) => {
        const coords = r.coords ? { 
          latitude: r.coords.latitude, 
          longitude: r.coords.longitude 
        } : undefined;
        if (r.type === 'in') grouped.checkIns.push({ at: r.at, coords });
        if (r.type === 'out') grouped.checkOuts.push({ at: r.at, coords });
      });
      setRecords({ [user.id]: grouped });
      setIsCheckedIn(grouped.checkIns.length > grouped.checkOuts.length);
    } catch (e: any) {
      const msg = e?.message || 'Failed to load attendance';
      setErrorText(msg);
      if (/401|unauthorized/i.test(msg)) {
        try { await signOut(); } catch {}
      }
    }
  };

  const checkIn = async () => {
    if (!user) return;
    if (!coords) {
      setErrorText('Please wait for location to be available');
      return;
    }
    setIsCheckingIn(true);
    try {
      const token = await AsyncStorage.getItem('@myapp:token');
      console.log('📤 Sending check-in with coords:', coords);
      await apiFetch('/attendance/check-in', {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          latitude: coords.latitude, 
          longitude: coords.longitude 
        }),
      });
      await refreshRecords();
      setErrorText('');
    } catch (e: any) {
      setErrorText(e?.message || 'Failed to check in');
    } finally {
      setIsCheckingIn(false);
    }
  };

  const checkOut = async () => {
    if (!user) return;
    if (!coords) {
      setErrorText('Please wait for location to be available');
      return;
    }
    try {
      const token = await AsyncStorage.getItem('@myapp:token');
      console.log('📤 Sending check-out with coords:', coords);
      await apiFetch('/attendance/check-out', {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          latitude: coords.latitude, 
          longitude: coords.longitude 
        }),
      });
      await refreshRecords();
      setErrorText('');
    } catch (e: any) {
      setErrorText(e?.message || 'Failed to check out');
    }
  };

  const myRecords: AttendanceRecord | null = useMemo(() => {
    if (!user) return null;
    return records[user.id] ?? null;
  }, [records, user]);

  const daysInRange = useMemo(() => {
    const out: { iso: string; date: Date }[] = [];
    const now = new Date();
    const start = new Date(now);
    if (range === 'week') start.setDate(now.getDate() - 6);
    if (range === 'month') start.setMonth(now.getMonth(), 1);
    if (range === 'year') start.setFullYear(now.getFullYear(), 0, 1);
    start.setHours(0,0,0,0);
    const cursor = new Date(start);
    while (cursor <= now) {
      const d = new Date(cursor);
      out.push({ iso: d.toISOString().slice(0,10), date: d });
      cursor.setDate(cursor.getDate() + 1);
    }
    return out;
  }, [range]);

  const tableRows = useMemo(() => {
    if (!myRecords) return [];
    const byDay = new Map<string, { 
      in?: string; 
      out?: string; 
      coordsIn?: Coordinates; 
      coordsOut?: Coordinates 
    }>();
    myRecords.checkIns.forEach((e) => {
      const day = e.at.slice(0,10);
      const row = byDay.get(day) || {};
      row.in = e.at;
      row.coordsIn = e.coords;
      byDay.set(day, row);
    });
    myRecords.checkOuts.forEach((e) => {
      const day = e.at.slice(0,10);
      const row = byDay.get(day) || {};
      row.out = e.at;
      row.coordsOut = e.coords;
      byDay.set(day, row);
    });
    return daysInRange.map(({ iso, date }) => {
      const d = byDay.get(iso) || {};
      const dayName = date.toLocaleDateString(undefined, { weekday: 'short' });
      return {
        key: iso,
        dateStr: date.toLocaleDateString(),
        dayName,
        inTime: d.in ? new Date(d.in).toLocaleTimeString() : '—',
        outTime: d.out ? new Date(d.out).toLocaleTimeString() : '—',
        coordsIn: d.coordsIn ? `(${d.coordsIn.latitude.toFixed(4)}, ${d.coordsIn.longitude.toFixed(4)})` : '',
        coordsOut: d.coordsOut ? `(${d.coordsOut.latitude.toFixed(4)}, ${d.coordsOut.longitude.toFixed(4)})` : '',
        present: Boolean(d.in || d.out),
      };
    });
  }, [myRecords, daysInRange]);

  const progressPct = useMemo(() => {
    if (tableRows.length === 0) return 0;
    const present = tableRows.filter((r) => r.present).length;
    return Math.round((present / tableRows.length) * 100);
  }, [tableRows]);

  const lastEventText = useMemo(() => {
    if (!myRecords) return '—';
    const lastCheckIn = myRecords.checkIns[myRecords.checkIns.length - 1];
    const lastCheckOut = myRecords.checkOuts[myRecords.checkOuts.length - 1];
    const fmt = (iso?: string) => (iso ? new Date(iso).toLocaleString() : '—');
    const lastIn = lastCheckIn?.at;
    const lastOut = lastCheckOut?.at;
    return `Last In: ${fmt(lastIn)} | Last Out: ${fmt(lastOut)}`;
  }, [myRecords]);

  return (
    <View style={{ flex: 1, padding: 20, gap: 16, justifyContent: 'center' }}>
      {!user ? (
        <Text style={{ textAlign: 'center', fontSize: 16 }}>
          Please login to use attendance.
        </Text>
      ) : (
        <>
          <Text style={{ fontSize: 22, fontWeight: 'bold', textAlign: 'center' }}>
            Attendance
          </Text>
          {Platform.OS === 'web' && !isSecureContext && (
            <Text style={{ 
              textAlign: 'center', 
              color: 'orange', 
              backgroundColor: '#fff3cd', 
              padding: 10, 
              borderRadius: 5, 
              marginBottom: 10 
            }}>
              ⚠️ Geolocation requires HTTPS. Please access via https:// or http://localhost
            </Text>
          )}
          {isLoadingLocation ? (
            <Text style={{ textAlign: 'center', color: 'blue', marginBottom: 6 }}>
              Getting your location...
            </Text>
          ) : (
            <Text style={{ textAlign: 'center', marginBottom: 6 }}>
              {address || formatCoords(coords) || 'No location yet'}
            </Text>
          )}
          <Text style={{ textAlign: 'center' }}>{lastEventText}</Text>
          {!!errorText && (
            <Text style={{ 
              textAlign: 'center', 
              color: 'red', 
              backgroundColor: '#ffebee', 
              padding: 10, 
              borderRadius: 5, 
              marginBottom: 10 
            }}>
              {errorText}
            </Text>
          )}
          <View style={{ gap: 10 }}>
            <Button 
              title={isLoadingLocation ? 'Getting Location...' : 'Refresh Location'} 
              onPress={refreshLocation} 
              disabled={isLoadingLocation} 
            />
            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8 }}>
              <Button 
                title={`Week${range==='week'?' ✓':''}`} 
                onPress={async () => { setRange('week'); await refreshRecords(); }} 
              />
              <Button 
                title={`Month${range==='month'?' ✓':''}`} 
                onPress={async () => { setRange('month'); await refreshRecords(); }} 
              />
              <Button 
                title={`Year${range==='year'?' ✓':''}`} 
                onPress={async () => { setRange('year'); await refreshRecords(); }} 
              />
            </View>
            <Text style={{ textAlign: 'center' }}>Progress: {progressPct}%</Text>
            <Button 
              title={isCheckingIn ? 'Checking In...' : 'Check In'} 
              onPress={checkIn} 
              disabled={isCheckingIn || isCheckedIn || !coords} 
            />
            <Button 
              title="Check Out" 
              onPress={checkOut} 
              disabled={!isCheckedIn || !coords} 
            />
            <Button 
              title={showList ? 'Hide List' : 'Show List'} 
              onPress={() => setShowList(!showList)} 
            />
            <Button 
              title="Sign Out" 
              onPress={signOut} 
              color="red" 
            />
          </View>

          {showList && (
            <ScrollView style={{ flex: 1, marginTop: 20 }}>
              <View style={{ gap: 10 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', textAlign: 'center' }}>
                  Attendance Records ({range})
                </Text>
                {tableRows.length === 0 ? (
                  <Text style={{ textAlign: 'center', color: '#666', padding: 20 }}>
                    No records found for this period
                  </Text>
                ) : (
                  <FlatList
                    data={tableRows}
                    keyExtractor={(item) => item.key}
                    scrollEnabled={false}
                    renderItem={({ item }) => (
                      <View 
                        style={{ 
                          padding: 12, 
                          marginBottom: 8, 
                          backgroundColor: item.present ? '#e8f5e9' : '#f5f5f5',
                          borderRadius: 8,
                          borderLeftWidth: 4,
                          borderLeftColor: item.present ? '#4caf50' : '#9e9e9e'
                        }}
                      >
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                          <Text style={{ fontWeight: 'bold', fontSize: 16 }}>
                            {item.dayName}, {item.dateStr}
                          </Text>
                          {item.present && (
                            <Text style={{ color: '#4caf50', fontWeight: 'bold' }}>✓</Text>
                          )}
                        </View>
                        <View style={{ gap: 4 }}>
                          <Text style={{ fontSize: 14 }}>
                            Check In: {item.inTime}
                            {item.coordsIn && (
                              <Text style={{ fontSize: 12, color: '#666' }}> {item.coordsIn}</Text>
                            )}
                          </Text>
                          <Text style={{ fontSize: 14 }}>
                            Check Out: {item.outTime}
                            {item.coordsOut && (
                              <Text style={{ fontSize: 12, color: '#666' }}> {item.coordsOut}</Text>
                            )}
                          </Text>
                        </View>
                      </View>
                    )}
                  />
                )}
              </View>
            </ScrollView>
          )}
        </>
      )}
    </View>
  );
}