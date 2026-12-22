const library = [
  {
    title: "Learn Javascript",
    author: "John",
    status: { own: true, reading: false, read: false },
  },
  {
    title: "Learn CSS",
    author: "Jane",
    status: { own: true, reading: false, read: false },
  },
  {
    title: "Learn HTML",
    author: "Doe",
    status: { own: true, reading: false, read: false },
  },
];

library[0].status.read = true;
library[1].status.read = true;
library[2].status.read = true;

const { firstBook } = library[0].title;

const str = JSON.stringify(library);
