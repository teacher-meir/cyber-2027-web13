const products = [
    { name: "חלה", price: 12, stock: 5 },
    { name: "באגט", price: 15, stock: 0 },
    { name: "עוגיות", price: 20, stock: 8 },
    { name: "פיתה", price: 6, stock: 10 }
];

products.forEach(p => {
    console.log(p.name + "........");
});

// האם יש מוצר שהמחיר שלו גדול מ-10
console.log(products.some(pr => pr.price > 10)); // true

// כל המוצרים שהאורך של שמם הוא 4
console.log(products.filter(item => item.name.length === 4));

// המוצר הראשון שהאורך של שמו הוא 4
console.log(products.find(item => item.name.length === 4));   // { name: "באגט", price: 15, stock: 0 }
console.log(products.find(item => item.name.length === 100)); // undefined

// האם כל המוצרים במלאי
console.log(products.every(product => product.stock > 0));

// כל כרטיסיות המוצרים
const names = products.map(pr => pr.name); // מערך שמות מוצרים
console.log(names); // ['חלה', 'באגט', 'עוגיות', 'פיתה']

const divs = products.map(item => {
    return `<div class="card">
                <h1>${item.name}</h1>
                <p>stock: ${item.stock}</p>
                <p>price: ${item.price}$</p>
            </div>`;
});
// console.log(divs);
document.body.innerHTML += divs.join('');
