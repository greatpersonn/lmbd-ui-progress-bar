import styled, { keyframes } from "styled-components";

/* ===== animations ===== */

const move = keyframes`
  from {
    background-position: 0 0;
  }
  to {
    background-position: 48px 48px;
  }
`;

/* ===== layout ===== */

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
`;

/* ===== card ===== */

export const Card = styled.div`
  min-width: 250px;
  padding: 16px 24px;
  border-radius: 25px;

  background: linear-gradient(to bottom, #1a150e, #0f0c08);
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.85);
`;

/* ===== header ===== */

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 35 px;
  padding-bottom: 8px;

  font-size: 1.1rem;
  letter-spacing: 0.04em;
  color: #e7dcc6;
`;

export const Time = styled.span`
  color: #c9b37c;
  font-variant-numeric: tabular-nums;
`;

/* ===== progress bar ===== */

export const Bar = styled.div`
  position: relative;
  height: 12px;
  border-radius: 12px;

  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(58, 47, 28, 0.7);
  overflow: hidden;
`;

export const Texture = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.3;

  background-image: repeating-linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.08) 0px,
    rgba(255, 255, 255, 0.08) 6px,
    transparent 6px,
    transparent 12px
  );

  animation: ${move} 2.2s linear infinite;
`;

export const Fill = styled.div<{ value: number }>`
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: ${({ value }) => value}%;

  border-radius: 12px;

  background: linear-gradient(to bottom, #e7d3a1, #bfa56a);
  box-shadow: 0 0 10px rgba(191, 165, 106, 0.45);
`;

export const Shine = styled.div`
  position: absolute;
  inset: 0;

  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.3),
    transparent,
    rgba(0, 0, 0, 0.3)
  );
`;

export const InnerFrame = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 12px;
  pointer-events: none;

  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
`;
