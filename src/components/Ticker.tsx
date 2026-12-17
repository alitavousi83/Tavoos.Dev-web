import { Spark } from "./icons";

const words = [
  "Artificial Intelligence",
  "Software Development",
  "Product Design",
  "Digital Products",
  "Entrepreneurship",
];

function Group({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="ticker__group" aria-hidden={duplicate || undefined}>
      {words.map((word) => (
        <span className="ticker__item" key={word}>
          <Spark className="ticker__spark" />
          <span>{word}</span>
        </span>
      ))}
    </div>
  );
}

export function Ticker() {
  return (
    <div className="ticker" aria-label="Areas of focus">
      <div className="ticker__track">
        <Group />
        <Group duplicate />
      </div>
    </div>
  );
}
