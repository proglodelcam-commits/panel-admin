
  try{
    const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js');
    const { getDatabase, ref, onValue, get, set, update, remove, runTransaction } = await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js');
    const { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } = await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js');
    const cfg={apiKey:'AIzaSyBfPmfE6axd_W0Z80b0L-Jbjy6q7l9_NTk',authDomain:'productos-globales-campo.firebaseapp.com',databaseURL:'https://productos-globales-campo-default-rtdb.firebaseio.com',projectId:'productos-globales-campo'};
    const _app=initializeApp(cfg);
    const db=getDatabase(_app);
    const auth=getAuth(_app);
    window.PG_ADMIN_UID=null;
    onAuthStateChanged(auth,u=>{ window.PG_ADMIN_UID=u?u.uid:null; });
    window.PGSync={
      ok:true,
      watch:(cb)=>onValue(ref(db,'productos'),s=>cb(s.val()||{})),
      watchNode:(path,cb)=>onValue(ref(db,path),s=>cb(s.val()||{})),
      pull:async()=>{ const s=await get(ref(db,'productos')); return s.val()||{}; },
      pushAll:(obj)=>update(ref(db,'productos'),obj),
      setOne:(id,obj)=>set(ref(db,'productos/'+id),obj),
      removeOne:(id)=>remove(ref(db,'productos/'+id)),
      /* --- Helpers genericos multi-nodo (usados por la app de escritorio para
            sincronizar clientes, ventas y transacciones en sus propios nodos) --- */
      pushNode:(path,obj)=>update(ref(db,path),obj),
      setAt:(path,obj)=>set(ref(db,path),obj),
      removeAt:(path)=>remove(ref(db,path)),
      pullNode:async(path)=>{ const s=await get(ref(db,path)); return s.val()||{}; },
      /* Suma/resta atomica (para estrellas: evita contar doble) */
      runTx:async(path,fn)=>{ const r=await runTransaction(ref(db,path),fn); return {committed:r.committed, snapshot:r.snapshot?r.snapshot.val():null}; },
      seedIfEmpty:async(obj)=>{ const s=await get(ref(db,'productos')); if(!s.exists()||!Object.keys(s.val()||{}).length){ await update(ref(db,'productos'),obj); return true;} return false; },
      nextRecibo:async()=>{ const r=ref(db,'meta/contador_recibo'); const s=await get(r); const n=s.exists()?parseInt(s.val()||1001):1001; await set(r,n+1); return String(n).padStart(7,'0'); },
      /* --- Autenticacion Firebase (Email/Password) para el administrador --- */
      signIn:async(email,pass)=>{ const c=await signInWithEmailAndPassword(auth,email,pass); return c.user?c.user.uid:null; },
      signOut:async()=>{ try{ await signOut(auth); }catch(e){} },
      idToken:async()=>{if(!auth.currentUser)throw Error("Ingresá con tu correo administrador de Firebase.");return auth.currentUser.getIdToken(true);},
      currentUid:()=>window.PG_ADMIN_UID,
      /* --- Estado real del enlace en tiempo real con la nube (.info/connected) --- */
      onConnected:(cb)=>onValue(ref(db,'.info/connected'),s=>cb(s.val()===true))
    };
  }catch(e){ window.PGSync={ok:false,error:String(e)}; }
  if(typeof window.__pgSyncReady==='function') window.__pgSyncReady();
