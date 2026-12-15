import { Button } from "./Button";
import { StyledVehicleBrowseSection } from "./VehicleBrowseSection.styles";
import { useEffect, useState } from "react";

export default function VehicleBrowseSection({ vehiclesHref }) {
  const [buttonSize, setButtonSize] = useState("large");

  useEffect(() => {
    const mobile = window.matchMedia("(width < 768px)");
    const tabletOrSmaller = window.matchMedia("(width < 1024px)");

    function updateButtonSize() {
      if (mobile.matches) {
        setButtonSize("small");
      } else {
        setButtonSize(tabletOrSmaller.matches ? "medium" : "large");
      }
    }

    updateButtonSize();
    mobile.addEventListener("change", updateButtonSize);
    tabletOrSmaller.addEventListener("change", updateButtonSize);

    return () => {
      mobile.removeEventListener("change", updateButtonSize);
      tabletOrSmaller.removeEventListener("change", updateButtonSize);
    };
  }, []);
  return (
    <StyledVehicleBrowseSection aria-labelledby="vehicle-browse-title">
      <div className="vehicle-browse__inner layout-inner">
        <div>
          <h2 id="vehicle-browse-title" className="vehicle-browse__title">
            찾고 있는 한국 중고차가 있나요?
          </h2>
          <p className="vehicle-browse__description">
            망고카에서 다양한 한국 중고차를 만나보세요.
          </p>
        </div>

        <Button
          className="vehicle-browse__button"
          href={vehiclesHref}
          disabled={!vehiclesHref}
          variant="fill"
          tone="secondary"
          size={buttonSize}
          showTrailingIcon
        >
          차량 둘러보기
        </Button>
      </div>
    </StyledVehicleBrowseSection>
  );
}
