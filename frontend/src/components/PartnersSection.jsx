import "./PartnersSection.css";

const rows = [
  [
    ["CIG SHIPPING", "cig-shipping.svg"],
    ["ONE", "one.svg"],
    ["HYUNDAI GLOVIS", "hyundai-glovis.svg"],
    ["MAERSK", "maersk.svg"],
  ],
  [
    ["EGK Marine", "egk-marine.svg"],
    ["MKAUTO", "mkauto.svg"],
    ["AUTOIMPORTA", "autoimporta.svg"],
    ["International Korea Automotive", "international-korea-automotive.svg"],
  ],
  [
    ["Авто Премьер", "avto-premier.svg"],
    ["Hana Bank", "hana-bank.svg"],
    ["Woori Bank", "woori-bank.svg"],
    ["PortOne", "portone.svg"],
  ],
  [
    ["PayPal", "paypal.svg"],
    ["Binance", "binance.svg"],
    ["Bithumb", "bithumb.svg"],
  ],
];

const partnersPath = `${import.meta.env.BASE_URL}partners/`;
const partnerNames = rows.flat().map(([name]) => name).join(" · ");

export default function PartnersSection() {
  return (
    <section className="partners" aria-labelledby="partners-title">
      <div className="partners__inner layout-inner">
        {/* <div className="partners__feature">
          <h2 id="partners-title">망고카 공식 제휴 및 협력사</h2>
          <p className="partners__names">{partnerNames}</p>
        </div> */}
      </div>

      <div className="partners__marquee" aria-hidden="true">
        {rows.map((row) => (
          <div className="partners__row" key={row[0][1]}>
            <div className="partners__track">
              {[0, 1].map((copy) => (
                <div className="partners__group" key={copy}>
                  {row.map(([, file]) => (
                    <span className="partners__logo" key={file}>
                      <img src={`${partnersPath}${file}`} alt="" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
}