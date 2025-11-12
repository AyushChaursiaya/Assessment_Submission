import React from "react";

const DetailPanel = () => {
  if (!person) return null;

  return (
    <div>
      <div>
        <h2>{person.name}</h2>
        <button onClick={onClick} className="" aria-label="close details panle">
          X
        </button>
      </div>
      <div>
        <div>
          <strong>Role: </strong>
          <span>{person.role}</span>
        </div>
        <div>
            <strong>Loction: </strong>
            <span>{person.loction}</span>
        </div>
        <div>
            <strong>Rate: </strong>
            <span>{person.rate}</span>
        </div>
        <div>
            <strong>Id: </strong>
            <span>{person.id}</span>
        </div>
      </div>
    </div>
  );
};

export default DetailPanel;
