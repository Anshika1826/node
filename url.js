const url = require('url');
const myurl='http:/localhost:3000?name="john"&age=30';
const parseURL = url.parse(myurl,true);
console.log(parseURL);
console.log(parseURL.pathname);
console.log(parseURL.host);
console.log(parseURL.query);

    