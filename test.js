let peoples = [
  {
    name: 'Casper',
    like: '鍋燒意麵',
    age: 18
  },
  {
    name: 'Wang',
    like: '炒麵',
    age: 24
  },
  {
    name: 'Bobo',
    like: '蘿蔔泥',
    age: 1
  },
  {
    name: '滷蛋',
    like: '蘿蔔泥',
    age: 3
  }
];

var newPeoples = peoples.map((people)=>{
  return (people.age >= 18) ? {...people, adult:true} : {...people, adult:false}
})
//取最大值
var maxAge = peoples.reduce(
    (acc, curr)=>{
        return Math.max(acc, curr.age);
  //return acc+curr.age;
    },0
)
console.log("Max age:",maxAge)


//加總
var sumAge = peoples.reduce((acc, curr)=>{
  return acc + curr.age;
},0)
console.log("sum age:",sumAge)
console.log("avg age:",sumAge/peoples.length)


var months = ['March', 'Jan', 'Feb', 'Dec'];
months.sort();
console.log(months);

var numbers = [40, 100, 1, 5, 25, 10];
numbers.sort((a,b)=>b-a);
console.log(numbers);


var items = [
    { name: "Edward", value: 21 },
    { name: "Sharpe", value: 37 },
    { name: "And", value: 45 },
];
// items.sort((a, b) => a.value - b.value);
// console.log(items);

items.sort(function(a, b) {
    if (a.name < b.name) {
        return -1;
    } else if (a.name > b.name) {
        return 1;
    }
    return 0;
});

console.log(items);