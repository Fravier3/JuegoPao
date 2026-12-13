let pending = false
const version = 'tokio1'
async function checkVersion(){
  if(document.hidden) return
  try{
    const response = await fetch('version.txt?check='+Date.now(),{cache:'no-store'})
    const latest = (await response.text()).trim()
    if(response.ok && /^tokio\d+$/.test(latest) && latest !== version) pending=true
    const menu = document.querySelector('#startScreen, #finish')
    const over = document.querySelector('#gameOverScreen')
    if(pending && ((!menu.hidden && menu.dataset.mode!=="pause") || (over && !over.hidden))){
      const url = new URL(location.href)
      if(url.searchParams.get('release')===latest) return
      url.searchParams.set('release',latest)
      location.replace(url)
    }
  }catch{}
}
document.addEventListener('visibilitychange',checkVersion)
window.addEventListener('pageshow',checkVersion)
setInterval(checkVersion,60000)
