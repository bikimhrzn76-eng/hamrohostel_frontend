// Owners can do everything. Everyone else needs one of the listed roles.
export const can = (user, roles) => user.role === "owner" || roles.includes(user.role);
