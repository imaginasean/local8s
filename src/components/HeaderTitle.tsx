type Props = {
  children: string;
};

export function HeaderTitle({ children }: Props) {
  return <h1 className="header-title">{children}</h1>;
}
