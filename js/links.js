// 正式站配置。四个新子域均为拟用名，构建前可改。href 只用于单文件预览。
;(() => {
const domain='hrastra.cc'
const labels={void:'void',games:'games',thought:'painting',music:'music',cinema:'cinema'}
const links = [
  { id: 'void', name: '文字', latin: 'Litterae', motif: '黑太阳',
    href: 'https://void.hrastra.cc/', localExhibit: true },
  { id: 'games', name: '游戏', latin: 'Ludi', motif: '骰中世界',
    href: '#/games', line: '掷下骰子，沿棋盘小径走进群山。' },
  { id: 'thought', name: '绘画', latin: 'Pictura', motif: '画中世界',
    href: '#/thought', line: '飞过断阶与花窗，在流动的天幕下看画。' },
  { id: 'music', name: '音乐', latin: 'Musica', motif: '天鹅琴',
    href: '#/music', line: '琴弦停下，余音还在水面上走。' },
  { id: 'cinema', name: '影像', latin: 'Imagines', motif: '私人影院',
    href: '#/cinema', line: '灯光暗下，银幕亮起。' }
]
if(typeof window==='undefined'){
  module.exports={domain,labels,links}
  return
}
const simulation=location.protocol==='http:'&&location.hostname==='localhost'
const live=location.protocol==='https:'&&location.hostname===domain
window.ATLAS_LINKS=links.map(link=>{
  if(document.documentElement.hasAttribute('data-atlas-pages')){
    if(link.id==='void')return {...link,localExhibit:false}
    return {...link,href:new URL('./'+labels[link.id]+'/',document.baseURI).href,bridge:true}
  }
  if(!simulation&&!live)return link
  const name=labels[link.id]
  const href=simulation?'http://'+name+'.localhost:'+location.port+'/':'https://'+name+'.'+domain+'/'
  return {...link,href,localExhibit:false,bridge:true}
})
})()
