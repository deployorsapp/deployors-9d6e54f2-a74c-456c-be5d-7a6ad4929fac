
try{if(typeof Deployors!=="undefined"){Promise.resolve(Deployors.user()).then(function(u){currentUser=u||null}).catch(function(){});if(Deployors.admin)Promise.resolve(Deployors.admin.status()).then(function(s){var b=document.getElementById("open-admin");if(b)b.hidden=!s.owner}).catch(function(){})}}catch(e){console.error(e)}
