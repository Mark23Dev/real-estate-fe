const NavBtn = ({ title, ref }) => {
  return (
    <button className="hover:bg-black px-2 py-1 rounded-md"><a href={ref}>{title}</a></button>
  );
}

export default NavBtn;
