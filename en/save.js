const saveNames=[["雏菊","Daisy"],["金盏花","Marigold"],["绣球花","Hydrangea"],["风铃草","Bellflower"],["小银鱼","Silverfish"],["金鱼","Goldfish"],["锦鲤","Koi"],["蓝鳍鱼","Bluefin"],["草莓蛋糕","Strawberry Cake"],["蜂蜜松饼","Honey Pancakes"],["蓝莓派","Blueberry Pie"],["柠檬挞","Lemon Tart"]]
function convertSaveNames(save, english){
 const names=new Map(saveNames.map(([zh,en])=>english?[zh,en]:[en,zh]))
 const label=n=>names.get(n)??n
 return {...save,plants:save.plants?.map(p=>({...p,name:label(p.name)})),flowers:save.flowers?.map(label),fish:save.fish?.map(label),cakes:save.cakes?.map(label),bouquet:label(save.bouquet),gifts:save.gifts&&Object.fromEntries(Object.entries(save.gifts).map(([n,v])=>[label(n),v]))}
}
