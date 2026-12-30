let student: string = "Andrei";
let age: number = 12;
let isDone: boolean = true;

const arr: string[] = ["Hello", "Hey"];

// arr.push("44444")

const p: [number, boolean] = [11111, true];

// БУДУ БИТЬ ПАЛКОЙ
let y: any = "as";
y = 123;

let b: unknown = "Привет";

if (typeof b === "string") {
  b.toUpperCase();
}
// =======================

let c: string = "Привет";
c.toUpperCase();

function sum(a: number, b: number): number {
  return a + b;
}

const a = sum(123, 123);

function x(text: string): void {
  console.log(text);
}

function one(a: number, b: number, c?: number): void {}

one(1, 2);

type Status = "idle" | "loading" | "error";
 

const s: Status = "idle";

type UserType = { name: string; year: number; age: number | null };

const user1: UserType = {
  name: "Andrei",
  year: 2006,
  age: 19,
};

const user2: UserType = {
  name: "fdsfds",
  year: 123,
  age: null,
};

type AdminType = UserType & { isAdmin: boolean };

interface Utype {
  name: string;
  year: number;
  age: number | null;
}

interface AUtype extends Utype {
  isAdmin: boolean;
}

interface Settings {
  theme: "light" | "dark";
}

interface Settings {
  lang: string;
}

const settings: Settings = {
  theme: "light",
  lang: "en",
};

type Result =
  | { status: "success"; data: string }
  | { status: "error"; message: string };

// Generic
function getFirst<T>(arr: T[]): T {
  return arr[0];
}

getFirst<number>([1, 2, 3, 4]);
getFirst<string>(["ghhghg", "fdfjfjjfjf"]);
