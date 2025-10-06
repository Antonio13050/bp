package com.bp.api.config;

import com.bp.api.model.Role;
import com.bp.api.model.User;
import com.bp.api.repository.RoleRepository;
import com.bp.api.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Set;

@Configuration
public class UserConfig implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public UserConfig(RoleRepository roleRepository,
                      UserRepository userRepository,
                      BCryptPasswordEncoder passwordEncoder) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        Role roleAdmin = roleRepository.findByNome(Role.Values.ADMIN.name())
                .orElseGet(() -> {
                    Role newRole = new Role();
                    newRole.setNome(Role.Values.ADMIN.name());
                    return roleRepository.save(newRole);
                });

        Role roleUser = roleRepository.findByNome(Role.Values.USER.name())
                .orElseGet(() -> {
                    Role newRole = new Role();
                    newRole.setNome(Role.Values.USER.name());
                    return roleRepository.save(newRole);
                });

        userRepository.findByNome("admin").ifPresentOrElse(
                user -> {
                    System.out.println("Admin já existe");
                },
                () -> {
                    var user = new User();
                    user.setNome("admin");
                    user.setEmail("admin@admin.com");
                    user.setSenha(passwordEncoder.encode("admin"));
                    user.setAtivo(true);
                    user.setRoles(Set.of(roleAdmin));
                    userRepository.save(user);
                    System.out.println("Admin criado com sucesso");
                }
        );

        userRepository.findByNome("user").ifPresentOrElse(
                user -> {
                    System.out.println("User já existe");
                },
                () -> {
                    var user = new User();
                    user.setNome("user");
                    user.setEmail("user@user.com");
                    user.setSenha(passwordEncoder.encode("user"));
                    user.setAtivo(true);
                    user.setRoles(Set.of(roleUser));
                    userRepository.save(user);
                    System.out.println("User criado com sucesso");
                }
        );
    }
}
