import React, { useCallback, useState } from "react";

type MainBannerProps = {
  title: string;
  description: string;
  banner: string;
};


function Test(){
  console.log('Test')
}


const MainBanner = (props: MainBannerProps) => {
  const [Count, setCount] = useState<Array<number>>([]);
  const getZero = useCallback(() => Count, [Count]);
  const getZeroTWo = () => Count;


  return (
    <>
      <section className="main-banner">
        <div className="container-fluid">
          <div className="wrapper d-flex">
            <div className="content d-flex justify-content-start align-items-end">
              <div className="main-heading">
                <h1>{props.title}</h1>
              </div>
              <div className="para">
                <p>{props.description}</p>
              </div>
            </div>
            <div className="contact-banner">
              <img src={props.banner} alt="contact-banner" />
            </div>
          </div>
        </div>
      </section>

      <button onClick={Test}>+</button>
      {Count}
      <button>-</button>
    </>
  );
};

export default MainBanner;
