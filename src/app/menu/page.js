import MenuList from "@/components/menuList";

const MenuPage = ({ handleAddToCart }) => {
  return (
    <div>
      <MenuList handleAddToCart={handleAddToCart} />
    </div>
  );
};

export default MenuPage;
