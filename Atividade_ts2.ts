export { };
interface Film {
  name: string;
  year: number;
  onDisplay: boolean;
}
const dataFilms = ({ name, year, onDisplay }: Film): void => {
  console.log(
    `O nome do filme e ${name}, ele foi lançado no ano de ${year}. É ele está ativo? ${onDisplay}`,
  );
};

dataFilms({
  name: "Velozes e Furiosos",
  year: 2026,
  onDisplay: true,
});
