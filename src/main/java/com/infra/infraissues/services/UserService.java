package com.infra.infraissues.services;

import com.infra.infraissues.controllers.dto.UserDTO;
import com.infra.infraissues.controllers.models.UserModel;
import com.infra.infraissues.exceptions.ResourceNotFoundException;
import com.infra.infraissues.models.Account;
import com.infra.infraissues.models.Profile;
import com.infra.infraissues.models.Role;
import com.infra.infraissues.models.User;
import com.infra.infraissues.repositories.ProfileRepository;
import com.infra.infraissues.repositories.RoleRepository;
import com.infra.infraissues.repositories.UserRepository;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.parameters.P;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final ProfileRepository profileRepository;

    public UserService(
            UserRepository userRepository,
            RoleRepository roleRepository,
            PasswordEncoder passwordEncoder,
            ProfileRepository profileRepository
    ) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.profileRepository = profileRepository;
    }

    public List<UserDTO> buildUserDetails(List<User> users) {
        List<UserDTO> userDetails = new ArrayList<>();
        for (User u: users) {
            userDetails.add(new UserDTO(u));
        }
        return userDetails;
    }

    public Optional<User> getReferenceById(Long id) {
        return this.userRepository.getReferenceById(id);
    }

    public List<UserDTO> getUsersByAccount(Integer accountId, Pageable pageable) {
        List<User> users = this.userRepository.findAllByAccountId(accountId, pageable);
        return this.buildUserDetails(users);
    }

    public List<UserDTO> getStaffUsersByAccount(Integer accountId, Pageable pageable) {
        List<User> users = this.userRepository.findAllStaffByAccountId(accountId, pageable);
        return this.buildUserDetails(users);
    }

    public Optional<User> getUserById(Integer userId) {
        return this.userRepository.findById(userId);
    }

    public User getFirstAdminUser(Integer accountId) {
        return this.userRepository.findFirstAdminForAccount(accountId);
    }

    public UserDTO getUserDTOById(Integer userId) {
        Optional<User> user = this.userRepository.findById(userId);
        if (user.isEmpty()) {
            throw new ResourceNotFoundException("User Not Found");
        }
        User u = user.get();
        return new UserDTO(u);
    }

    public UserDTO createUser(UserModel userModel, Account account) {
        Role role = this.roleRepository.findByName(userModel.getRoleName()).orElse(null);
        if (role == null) {
            throw new IllegalArgumentException("Invalid Role");
        }
        User user = new User(userModel, account, role, this.passwordEncoder);
        user = this.userRepository.save(user);
        return new UserDTO(user);
    }

    public UserDTO saveUser(User storedUser) {
        storedUser = this.userRepository.save(storedUser);
        return new UserDTO(storedUser);
    }

    public Profile getUserProfile(Integer userId, Account account) {
        Profile profile = this.profileRepository.getProfileByUserAndAccount(userId, account.getId()).orElse(null);
        if (Objects.isNull(profile)) {
            throw new ResourceNotFoundException("Profile Not Found");
        }
        return profile;
    }

    public Profile createUserProfile(Long userId, Boolean emailNotifications) {
        User user = this.userRepository.getReferenceById(userId).orElse(null);
        if (Objects.isNull(user)) {
            throw new ResourceNotFoundException("Invalid User");
        }
        Profile profile = new Profile();
        profile.setEmailNotifications(emailNotifications);
        profile.setUser(user);
        return this.profileRepository.save(profile);
    }
}