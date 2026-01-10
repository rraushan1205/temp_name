import Navbar from "../components/Navbar";

// temporary mock user
const mockUser = null;
// later replace with session user

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar user={mockUser} />
      {children}
    </>
  );
}
