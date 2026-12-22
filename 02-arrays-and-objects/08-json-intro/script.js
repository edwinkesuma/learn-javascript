const post = {
  id: 1,
  title: "Post One",
  body: "This is a body",
};

const str = JSON.stringify(post);

const obj = JSON.parse(str);

console.log(obj);
