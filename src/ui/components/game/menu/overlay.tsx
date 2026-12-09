import type { ClassName } from "@core/types/react";
import type { CSSProperties, ReactNode } from "react";
import type { MenuId } from "./types";
import cn from "@core/utils/tailwind";
import Container from "@ui/components/base/Container";
import Stack from "@ui/components/base/Stack";
import { useMenu } from "@ui/hooks/useMenu";
import { usePlayerFields } from "@ui/hooks/usePlayer";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { getMenu } from "./store";

const TRANSITION_TIME = 150;

interface OverlayProps {
  menuId: MenuId;
  children?: ReactNode;
  overlayChildren?: ReactNode;
  menuChildren?: ReactNode;
  menuClassName?: ClassName;
  containerClassName?: ClassName;
  blockClosing?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
}

function Overlay({
  menuId,
  children,
  overlayChildren,
  menuChildren,
  menuClassName,
  containerClassName,
  blockClosing,
  onOpen,
  onClose,
}: OverlayProps) {
  const { menuBackgroundBlur } = usePlayerFields({
    player: ["menuBackgroundBlur"],
  });

  const { stack } = useMenu((state) => ({
    stack: state.stack,
  }));

  const { close, isOpen, isTop } = getMenu();
  const [shouldRender, setShouldRender] = useState(false);
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const menuContentRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  const currentlyOpen = isOpen(menuId);
  const shouldBlockClosing = blockClosing === undefined ? false : blockClosing;

  const onOpenEvent = useEffectEvent(() => {
    onOpen?.();
  });

  const onCloseEvent = useEffectEvent(() => {
    onClose?.();
  });

  useEffect(() => {
    let firstFrame = 0;
    let secondFrame = 0;
    let timeout = 0;

    if (currentlyOpen) {
      previouslyFocusedRef.current = document.activeElement as HTMLElement;

      setShouldRender(true);

      firstFrame = requestAnimationFrame(() => {
        setVisible(true);

        secondFrame = requestAnimationFrame(() => {
          onOpenEvent();
        });
      });
    } else {
      setVisible(false);
      onCloseEvent();

      timeout = window.setTimeout(() => {
        setShouldRender(false);

        previouslyFocusedRef.current?.focus();
      }, TRANSITION_TIME);
    }

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
      clearTimeout(timeout);
    };
  }, [currentlyOpen]);

  const onPointerDown = useEffectEvent((e: PointerEvent) => {
    const overlay = overlayRef.current;
    const isTargetInside = overlay?.contains(e.target as Node);
    if (
      overlay &&
      ((!isTargetInside && isTop(menuId)) || overlay === e.target) &&
      !shouldBlockClosing
    ) {
      close(menuId);
    }
  });

  const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === "Escape" && isTop(menuId) && !shouldBlockClosing) {
      e.preventDefault();
      close(menuId);
    }
  });

  useEffect(() => {
    if (!visible) return;

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, isTop, shouldBlockClosing]);

  const position = stack.findIndex((menu) => menu === menuId);
  const zIndexRef = useRef<number | null>(null);

  useEffect(() => {
    if (position !== -1 && zIndexRef.current === null) {
      zIndexRef.current = 100 + position * 10;
    }

    if (!shouldRender) {
      zIndexRef.current = null;
    }
  }, [position, shouldRender]);

  if (!shouldRender) return null;

  const overlayStyle: CSSProperties = {
    opacity: visible ? 1 : 0,
    transition: `opacity ${TRANSITION_TIME}ms ease-out`,
    zIndex: zIndexRef.current ?? 0,
  };

  const innerStyle: CSSProperties = {
    transform: `translateY(${visible ? "0%" : "-5%"})`,
    transition: `transform ${TRANSITION_TIME}ms ease-out`,
  };

  return (
    <Container
      id={menuId}
      ref={overlayRef}
      role="presentation"
      className={cn(
        "bg-overlay-2 fixed inset-0 items-center text-[1.5vmin] transition-opacity duration-150",
        menuBackgroundBlur && "backdrop-blur-[0.1em]",
      )}
      style={overlayStyle}
      inert={!visible || undefined}
    >
      {overlayChildren}
      <Container
        ref={menuContentRef}
        role="dialog"
        aria-modal="true"
        aria-label={menuId}
        className={cn(
          "bg-overlay-menu relative size-fit items-center rounded-[2em] p-[3em] text-[1.1em] shadow-[0_0_1.5em_1em_rgba(0,0,0,0.25)]",
          menuBackgroundBlur && "backdrop-blur-[0.1em]",
          menuClassName,
        )}
        style={innerStyle}
      >
        {menuChildren}
        <Stack col className={containerClassName}>
          {children}
        </Stack>
      </Container>
    </Container>
  );
}

export default Overlay;
