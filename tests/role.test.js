// MPS-TST-002 Role-based access tests (TC-04)
const { ROLES, requireRole, requireLogin } = require('../src/auth/roleMiddleware');

function mockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

describe('Role-based access control', () => {
  test('TC-04: normal user is blocked from an admin-only action (403)', () => {
    const res = mockRes();
    const next = jest.fn();
    requireRole(ROLES.ADMIN)({ session: { userId: 5, role: ROLES.USER } }, res, next);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });

  test('TC-04b: admin is allowed on an admin-only action', () => {
    const next = jest.fn();
    requireRole(ROLES.ADMIN)({ session: { userId: 1, role: ROLES.ADMIN } }, mockRes(), next);
    expect(next).toHaveBeenCalled();
  });

  test('TC-04c: visitor without a session must log in (401)', () => {
    const res = mockRes();
    requireLogin({ session: {} }, res, jest.fn());
    expect(res.status).toHaveBeenCalledWith(401);
  });
});
