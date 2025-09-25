type Props = {
  name: string;
};
export function FieldsComponent({ name }: Props) {
  return (
    <div>
      <div>{name}</div>
      <input type="text" placeholder="name" />
    </div>
  );
}
