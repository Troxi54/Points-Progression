import type { ContainerProps } from "../../base/Container";
import cn from "@core/utils/tailwind";
import Container from "../../base/Container";

export type UpgradeContainerDisplayProps = ContainerProps;

function UpgradeContainerDisplay({
  className,
  ...props
}: UpgradeContainerDisplayProps) {
  return (
    <Container
      className={cn(
        "items-center justify-evenly gap-[5%] overflow-x-auto overflow-y-visible bg-transparent px-[2em]",
        className,
      )}
      {...props}
    />
  );
}

export default UpgradeContainerDisplay;
