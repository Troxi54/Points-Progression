import type { ClassName } from "@core/types/react";
import type { PinnedCurrencyId } from "@game/currencies/types";
import type { Ref } from "react";
import type { CurrencyComponentProps } from "./CurrencyContent";
import { usePinnedCurrencyVisibility } from "@ui/hooks/usePinnedCurrencyVisibility";
import mergeRefs from "merge-refs";
import Container from "../../base/Container";
import Paragraph from "../../base/Paragraph";
import CurrencyContent from "./CurrencyContent";

interface Props extends CurrencyComponentProps {
  containerClassName?: ClassName;
  ref?: Ref<HTMLDivElement>;
  pinnedCurrencyId?: PinnedCurrencyId;
}

function Currency({
  containerClassName,
  ref,
  pinnedCurrencyId,
  ...props
}: Props) {
  const pinnedRef = usePinnedCurrencyVisibility(pinnedCurrencyId);

  return (
    <Container className={containerClassName} ref={mergeRefs(ref, pinnedRef)}>
      <Paragraph>
        <CurrencyContent {...props} />
      </Paragraph>
    </Container>
  );
}

export default Currency;
