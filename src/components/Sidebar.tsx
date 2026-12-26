interface SidebarProps {
  onClose: () => void;
}

function Sidebar({ onClose }: SidebarProps) {
  return (
    <>
    <div className="sidebar">
      <button onClick={onClose}>Close</button>
      <h1>This is side barrrrrr</h1>
    </div>
    </>
    
  );
}
export default Sidebar