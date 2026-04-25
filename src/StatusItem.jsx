const StatusItem = ({ item }) => {
  const icones = {
    sucesso: "fa-solid fa-circle-check",
    falha: "fa-solid fa-circle-xmark",
    "nao-executado": "fa-solid fa-circle-chevron-right"
  };

  return (
    <div className="card">
      <div className="left">

        <i className={icones[item.tipo]}></i>

        <div className="info">
          <h2>
            {item.titulo}
            <span>{item.status}</span>
          </h2>

          {item.tipo === "nao-executado" && (
            <i className="fa-solid fa-circle-info info-icon"></i>
          )}
        </div>

      </div>

      <div className="tempo">
        {item.tempo}
      </div>
    </div>
  );
};

export default StatusItem;