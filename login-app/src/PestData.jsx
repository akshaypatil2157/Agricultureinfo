import { useParams } from "react-router-dom";

export default function PestData() {
  const { name } = useParams();

  return (
    <h1>Pesticide Page for {name}</h1>
  );
}
