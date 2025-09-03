// 1. 把下面 YOUR-CONFIG 换成你的
const firebaseConfig = {
  apiKey: "YOUR-API-KEY",
  authDomain: "YOUR-PROJECT.firebaseapp.com",
  projectId: "YOUR-PROJECT",
  storageBucket: "YOUR-PROJECT.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const wallRef = db.collection('diaries');

// 2. 监听实时更新
wallRef.orderBy('createdAt','desc').limit(100)
  .onSnapshot(snap=>{
    const wall=document.getElementById('wall');
    wall.innerHTML='';
    snap.forEach(doc=>{
      const d=doc.data();
      const div=document.createElement('div');
      div.className='card';
      div.innerHTML=`
        <header>${d.nick||'匿名'} · ${d.createdAt.toDate().toLocaleString()}</header>
        <div>${d.text}</div>
      `;
      wall.appendChild(div);
    });
  });

// 3. 发表
document.getElementById('postForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const text=document.getElementById('inputBox').value.trim();
  const nick=document.getElementById('nickInput').value.trim();
  if(!text) return alert('内容不能为空');
  await wallRef.add({text,nick,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
  e.target.reset();
});