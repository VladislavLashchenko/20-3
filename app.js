
// 1. Клас Node + LinkedList

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  // Додає елемент у кінець списку
  append(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    current.next = newNode;
  }

  // Видаляє перший елемент із заданими даними
  deleteItem(data) {
    if (!this.head) return;
    if (this.head.data === data) {
      this.head = this.head.next;
      return;
    }
    let current = this.head;
    while (current.next && current.next.data !== data) {
      current = current.next;
    }
    if (current.next) {
      current.next = current.next.next;
    }
  }

  // Додає елемент після певної позиції (позиція 0 — голова)
  addNthElement(data, position) {
    const newNode = new Node(data);
    if (position < 0) {
      console.log("X Позиція не може бути від'ємною!");
      return;
    }
    let current = this.head;
    let index = 0;
    while (current && index < position) {
      current = current.next;
      index++;
    }
    if (!current) {
      console.log("X Позиція за межами списку!");
      return;
    }
    newNode.next = current.next;
    current.next = newNode;
  }

  // Виводить список у консоль
  print() {
    const result = [];
    let current = this.head;
    while (current) {
      result.push(current.data);
      current = current.next;
    }
    console.log("LinkedList:", result.join(" -> "));
  }
}

// 2. Клас MyCollection

class MyCollection {
  constructor() {
    this.items = {};
    this.count = 0;
  }

  // Додає новий елемент у колекцію
  add(value) {
    this.count++;
    this.items[`*${this.count}*`] = value;
  }

  // Отримати елемент за ключем, наприклад get('*2*')
  get(key) {
    return this.items[key];
  }

  // Повернути весь об'єкт-колекцію
  getAll() {
    return this.items;
  }

  // Ітератор дозволяє обходити колекцію у for...of
  [Symbol.iterator]() {
    let index = 1;
    const count = this.count;
    const items = this.items;
    return {
      next() {
        if (index <= count) {
          const value = items[`*${index}*`];
          index++;
          return { value, done: false };
        }
        return { done: true };
      }
    };
  }
}

// 3. Клас Stack (Стек)

class Stack {
  constructor() {
    this.items = [];
  }

  push(item) {
    this.items.push(item);
  }

  pop() {
    if (this.isEmpty()) {
      throw new Error("Стек порожній!");
    }
    return this.items.pop();
  }

  peek() {
    return this.isEmpty() ? null : this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }

  clear() {
    this.items = [];
  }
}


// 4. Функція перевірки дужок (використовує Stack)


function checkSequence(str, brackets = ["()", "[]", "{}", "<>"]) {
  const stack = new Stack();
  const open = brackets.map(b => b[0]);
  const close = brackets.map(b => b[1]);

  for (const ch of str) {
    if (open.includes(ch)) {
      stack.push(ch);
    } else if (close.includes(ch)) {
      if (stack.isEmpty()) return false; // Закриваюча без відкриваючої
      const last = stack.pop();
      const pair = last + ch;
      if (!brackets.includes(pair)) return false;
    }
  }
  return stack.isEmpty();
}

// 5. Тести 

console.log("=== LinkedList Demo ===");
const list = new LinkedList();
list.append(1);
list.append(2);
list.append(3);
list.print();            // LinkedList: 1 -> 2 -> 3
list.deleteItem(2);
list.print();            // LinkedList: 1 -> 3
list.addNthElement(5, 1);
list.print();            // LinkedList: 1 -> 3 -> 5

console.log("\n=== MyCollection Demo ===");
const coll = new MyCollection();
coll.add("first");
coll.add("second");
coll.add("third");
console.log(coll.getAll()); // { '*1*': 'first', '*2*': 'second', '*3*': 'third' }
for (const val of coll) {
  console.log("Iterated:", val);
}

console.log("\n=== Stack Demo ===");
const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
console.log("Верхній елемент:", stack.peek());      // 30
console.log("Розмір стека:", stack.size());         // 3
console.log("Видаляємо:", stack.pop());             // 30
console.log("Розмір після pop:", stack.size());     // 2
console.log("Стек порожній?", stack.isEmpty());     // false

console.log("\n=== Bracket Checker Demo ===");
console.log(checkSequence("()(([]))"));   // true
console.log(checkSequence("{][)"));       // false
console.log(checkSequence("<{[()]}>"));   // true
console.log(checkSequence("((("));        // false
console.log(checkSequence(""));           // true
