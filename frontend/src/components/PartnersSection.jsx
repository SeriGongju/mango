import { StyledPartnersSection } from "./PartnersSection.styles.js";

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
    ["Encar", "encar.svg"],
    ["코오롱모빌리티그룹", "kolon-mobility-group.svg"],
    ["헤이딜러", "heydealer.svg"],
    ["SK렌터카", "sk-rent-a-car.svg"],
    ["K Car", "k-car.svg"],
    ["롯데오토글로벌", "lotte-auto-global.svg"],
    ["현대글로비스 · 오토벨", "hyundai-glovis-autobell.svg"],
    ["GG AUTO", "gg-auto.svg"],
  ],
  [
    ["PayPal", "paypal.svg"],
    ["Binance", "binance.svg"],
    ["Bithumb", "bithumb.svg"],
  ],
];

const partnersPath = `${import.meta.env.BASE_URL}partners/`;

export default function PartnersSection() {
  return (
    <StyledPartnersSection
      className="partners"
      aria-label="망고카 공식 제휴 및 협력사"
    >
      <div className="partners__inner layout-inner" />

      <div className="partners__marquee">
        {rows.map((row, rowIndex) => (
          <div
            className={
              rowIndex === 2
                ? "partners__row partners__row--network"
                : "partners__row"
            }
            key={row[0][1]}
          >
            <div className="partners__track">
              {[0, 1].map((copy) => (
                <div
                  className="partners__group"
                  key={copy}
                  aria-hidden={copy === 1}
                >
                  {row.map(([name, file]) => (
                    <span className="partners__logo" key={file}>
                      <img src={`${partnersPath}${file}`} alt={name} />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </StyledPartnersSection>
  );
}
