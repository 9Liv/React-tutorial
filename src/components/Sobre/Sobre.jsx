import "./Sobre.css";

export const Sobre = ({ categoria }) => {
  return (
    <div id={categoria}>
      <div id="resumo">
        <h2>Sobre mim</h2>
        <p>
          Meu nome é Fulano e eu estudo desenvolvimento web desde janeiro de 2024. 
          Comecei meus estudos em HTML/CSS e hoje tenho conhecimento de diversas tecnologias.
          <br />
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Architecto, eos blanditiis? 
          Rerum id debitis, cum sapiente incidunt accusantium deserunt reprehenderit aperiam, 
          possimus, doloribus vel. Libero iste commodi nemo in voluptatum?
        </p>
      </div>

      <div id="meus-conhecimentos">
        <h2>Meus conhecimentos</h2>
        <ul>
          <li><a href="#HTML">HTML</a></li>
          <li><a href="#CSS">CSS</a></li>
          <li><a href="#JavaScript">JavaScript</a></li>
          <li><a href="#ReactJS">ReactJS</a></li>
        </ul>
      </div>
    </div>
  );
};