INSERT INTO roles (role_id, nome) VALUES (1, 'ADMIN')
ON CONFLICT (role_id) DO NOTHING;

INSERT INTO roles (role_id, nome) VALUES (2, 'USER')
ON CONFLICT (role_id) DO NOTHING;
