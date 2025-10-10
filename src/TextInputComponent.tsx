type Props = {
  name: string;
};
export function TextInputComponent({ name }: Props) {
  return (
    <div>
      <div>{name}</div>
      <input type="text" placeholder="name" />
    </div>
  );
}
