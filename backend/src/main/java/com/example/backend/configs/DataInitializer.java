package com.example.backend.configs;

import com.example.backend.model.*;
import com.example.backend.repository.*;
import com.example.backend.utility.EncryptUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private IdentityCardRepository identityCardRepository;

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private LoanRepository loanRepository;

    @Autowired
    private BookCopyRepository  bookCopyRepository;


    @Override
    public void run(String... args) throws Exception {

        boolean hasAdmin = userRepository.existsByEmail("admin@admin.com");

        if (!hasAdmin) {
            IdentityCard adminIdentityCard = new IdentityCard();
            adminIdentityCard.setData(new byte[0]);
            adminIdentityCard = identityCardRepository.save(adminIdentityCard);

            User adminUser = new User();
            adminUser.setUsername("admin");
            adminUser.setPassword(EncryptUtil.hashPassword("Paroladeacces123!")); 
            adminUser.setFullName("Global Administrator");
            adminUser.setEmail("admin@admin.com");
            adminUser.setPhoneNumber("0000000000");
            adminUser.setActive(true);
            adminUser.setIdentityCard(adminIdentityCard);
            adminUser.setRegisterDate(LocalDateTime.now());
            adminUser.setRole("admin");
            adminUser.setLoans(null);

            userRepository.save(adminUser);
        }

        if(bookRepository.findAll().stream().count() < 10){
            for( int i =1 ;i <=10;i++){
                Book book = new Book();
                book.setAuthor("author" + i);
                book.setTitle("title" + i);
                book.setPublisher("publisher" + i);
                book.setCollection("collection" + i);
                book.setCoverType("covertype" + i);
                book.setElectronic(false);
                book.setEdition("edition" + i);
                book.setFormat("format" + i);
                book.setIsbn("isbn" + i);
                book.setPages(100+i);
                book.setYear(2010 + i);
                book.setTranslator("translator" + i);
                bookRepository.save(book);
            }
        }

        if(loanRepository.findAll().stream().count() < 10){
            BookCopy bookCopy = bookCopyRepository.findAll().stream().findFirst().orElse(null);
            User user = userRepository.findAll().stream().filter(x -> x.isActive() && x.getRole().equals("user") ).findFirst().orElse(null);
            for( int i =1 ;i <=10;i++){
                Loan loan = new Loan();
                loan.setReturnedDate(LocalDate.now());
                loan.setDueDate(LocalDate.now());
                loan.setBookCopy(bookCopy);
                loan.setUser(user);
                loanRepository.save(loan);
            }
        }
    }
}

