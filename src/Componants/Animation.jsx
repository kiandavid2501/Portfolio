import React from "react";

export const Animation = () => {
  return (
    <div className="dev-container">
      {/* Animation du développeur */}
      <div className="screen">
        <div className="code">
          const dev = "Hello World"; <br />
          function work() &#123; <br />
          &nbsp;&nbsp;console.log("Coding..."); <br />
          &#125; <br />
          setInterval(work, 1000); <br />
          // Keep creating amazing things!
        </div>
      </div>
      <div className="developer"></div>
    </div>
  );
};
