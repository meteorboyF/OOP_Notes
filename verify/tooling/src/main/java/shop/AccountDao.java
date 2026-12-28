package shop;

import java.sql.*;
import java.util.*;

public class AccountDao {
    private final String url;
    public AccountDao(String url) { this.url = url; }

    public void createTable() throws SQLException {
        try (Connection c = DriverManager.getConnection(url); Statement s = c.createStatement()) {
            s.execute("create table account(id int generated always as identity primary key, "
                    + "name varchar(50) not null unique, balance int not null check (balance >= 0))");
        }
    }

    public int insert(String name, int balance) throws SQLException {
        String sql = "insert into account(name, balance) values (?, ?)";
        try (Connection c = DriverManager.getConnection(url);
             PreparedStatement ps = c.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setString(1, name);                            // parameters count from 1
            ps.setInt(2, balance);
            ps.executeUpdate();
            try (ResultSet keys = ps.getGeneratedKeys()) { keys.next(); return keys.getInt(1); }
        }
    }

    public OptionalInt balance(String name) throws SQLException {
        try (Connection c = DriverManager.getConnection(url);
             PreparedStatement ps = c.prepareStatement("select balance from account where name = ?")) {
            ps.setString(1, name);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? OptionalInt.of(rs.getInt("balance")) : OptionalInt.empty();
            }
        }
    }

    // NEVER do this: the input becomes part of the SQL
    public int countUnsafe(String name) throws SQLException {
        try (Connection c = DriverManager.getConnection(url); Statement s = c.createStatement();
             ResultSet rs = s.executeQuery("select count(*) from account where name = '" + name + "'")) {
            rs.next();
            return rs.getInt(1);
        }
    }

    public void transfer(String from, String to, int amount) throws SQLException {
        try (Connection c = DriverManager.getConnection(url)) {
            c.setAutoCommit(false);                           // start a transaction
            try (PreparedStatement ps = c.prepareStatement("update account set balance = balance + ? where name = ?")) {
                change(ps, to, amount);
                change(ps, from, -amount);                    // breaks the check if there is not enough money
                c.commit();                                   // both changes, or ...
            } catch (SQLException e) {
                c.rollback();                                 // ... none
                throw e;
            }
        }
    }

    private static void change(PreparedStatement ps, String name, int amount) throws SQLException {
        ps.setInt(1, amount);
        ps.setString(2, name);
        if (ps.executeUpdate() != 1) throw new SQLException("no account " + name);
    }
}
