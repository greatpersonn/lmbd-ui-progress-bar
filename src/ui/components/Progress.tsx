import {
  Overlay,
  Card,
  Header,
  Time,
  Bar,
  Texture,
  Fill,
  Shine,
  InnerFrame,
} from "./Progress.styles";

interface ProgressProps {
  label: string;
  value: number;
  timeLeft?: string;
}

export function Progress({ label, value, timeLeft }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <Overlay>
      <Card>
        <Header>
          <span>{label}</span>
          {timeLeft && <Time>{timeLeft}</Time>}
        </Header>

        <Bar>
          <Texture />
          <Fill value={clamped}>
            <Shine />
          </Fill>
          <InnerFrame />
        </Bar>
      </Card>
    </Overlay>
  );
}
