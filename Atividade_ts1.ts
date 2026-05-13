export {};

interface Person {
    name: string;
    age: number;
}

const returnPerson = ({name, age}: Person): void => {
    console.log(`Olá ${name} seja bem vindo, a sua idade é ${age}`);
}
returnPerson({name:'pedro',
    age: 21});