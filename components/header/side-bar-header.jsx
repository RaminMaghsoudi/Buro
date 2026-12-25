import classess from "./side-bar-header.module.css";

export default function SideBarHeader({ Icon, currentPage }) {
  return (
    <div className={classess.header}>
      {Icon && <Icon className={classess.Icon} size={23} />}
      <span className={classess.maintitle}>
        {currentPage?.label?.charAt(0).toUpperCase() +
          currentPage?.label?.slice(1)}
      </span>
    </div>
  );
}
