import java.util.Scanner;

class Quiz {
    final int totalQuestions = 5;
    static int score = 0;

    void checkAnswer(String userAnswer, String correctAnswer) {
        if (userAnswer.trim().equalsIgnoreCase(correctAnswer)) {
            score++;
            System.out.println("Correct!");
        } else {
            System.out.println("Wrong, answer: " + correctAnswer);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Quiz q = new Quiz();
        String[] questions = {"Capital of Bangladesh?", "2 + 2 = ?", "Language of this course?", "Colour of a clear sky?", "Water boils at ? °C"};
        String[] answers = {"Dhaka", "4", "Java", "Blue", "100"};
        for (int i = 0; i < q.totalQuestions; i++) {
            System.out.print(questions[i] + " ");
            q.checkAnswer(sc.nextLine(), answers[i]);
        }
        System.out.println("Score: " + Quiz.score + "/" + q.totalQuestions);
    }
}
