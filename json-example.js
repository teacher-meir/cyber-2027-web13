// JSON = JS Object Notation
const obj = {
    a: 10,
    b: "hello",
    c: true,
    d: {
        x: 10,
        y: -5
    },
    e: [10, "999"],
    f() {}, // X
    g: new Date(), // הופך למחרוזת
};

// המרת אוביקט למחרוזת
// מוחק פונקציות, כבר לא מסוג המחלקה
const text = JSON.stringify(obj, null, 4);
console.log(text);

console.log(obj.a);
// המרת מחרוזת גייסון לאוביקט
// new אם רוצים להחזיר את המחלקה חובה לשלוח לבנאי ע"י
// console.log(text.a);
const jsonObj = JSON.parse(text);
console.log(jsonObj); // f כמו האוביקט הראשון ללא הפונקציה

console.log(obj === jsonObj); // לא אותו מצביע

// new Product(jsonObj.a, jsonObj.b, ....);