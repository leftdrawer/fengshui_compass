/* 한 트랜잭션으로 사례 집합을 저장한다. oncomplete 전에는 성공을 알리지 않는다. */
(function(root){
  'use strict';
  const M=root.EunhoWorkspaceModel;
  function open(){return new Promise((resolve,reject)=>{
    if(!root.indexedDB){reject(Error('이 브라우저에서는 사례 저장을 지원하지 않습니다. 다른 브라우저에서 열어 주세요.'));return;}
    const request=indexedDB.open('eunhodang-workspace',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('workspace');
    request.onerror=()=>reject(request.error||Error('사례 저장소를 열지 못했습니다.'));
    request.onblocked=()=>reject(Error('다른 탭을 닫은 뒤 사례 저장소를 다시 열어 주세요.'));
    request.onsuccess=()=>{
      const db=request.result;db.onversionchange=()=>db.close();
      function transaction(update,archive=false,key='root'){return new Promise((yes,no)=>{
        let tx,result,error;
        try{tx=db.transaction('workspace',update?'readwrite':'readonly');}catch(e){no(e);return;}
        tx.oncomplete=()=>yes(result);
        tx.onabort=()=>no(error||tx.error||Error('저장하지 못했습니다. 저장 공간과 브라우저 설정을 확인해 주세요.'));
        tx.onerror=()=>{error=tx.error;};
        const store=tx.objectStore('workspace'),get=store.get(key);
        get.onsuccess=()=>{try{if(key!=='root'){result=get.result||null;return;}const current=get.result||M.emptyState();if(current.format!==M.FORMAT||current.version!==M.VERSION)throw Error('저장 자료의 버전을 읽을 수 없습니다. 백업을 확인해 주세요.');result=update?update(M.clone(current)):current;if(update){if(!result||typeof result.then==='function')throw Error('저장 작업이 올바르지 않습니다.');if(archive)store.put(current,'beforeRestore');result.revision=(current.revision||0)+1;store.put(result,'root');}}catch(e){error=e;tx.abort();}};
      });}
      resolve({read:()=>transaction(null),mutate:fn=>transaction(fn),replace:(backup,revision)=>transaction(current=>{if(current.revision!==revision)throw Error('다른 탭에서 자료가 바뀌었습니다. 다시 검토해 주세요.');return M.parseBackup(JSON.stringify(backup));},true),readPrevious:()=>transaction(null,false,'beforeRestore'),close:()=>db.close()});
    };
  });}
  root.EunhoWorkspaceStore={open};
})(globalThis);
