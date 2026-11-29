import java.util.Scanner;

class Quiz {
    final int TOTAL_QUESTIONS = 5;
    static int score = 0;

    void checkAnswer(String userAnswer, String correctAnswer) {
        if (userAnswer.equalsIgnoreCase(correctAnswer)) score++;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] questions = {
            "Which program runs Java bytecode?",
            "How many primitive types does Java have?",
            "Default value of a boolean field?",
            "Keyword that creates an object?",
            "Return type of Math.pow?"
        };
        String[] answers = {"JVM", "8", "false", "new", "double"};
        Quiz q = new Quiz();
        for (int i = 0; i < q.TOTAL_QUESTIONS; i++) {
            System.out.print((i + 1) + ") " + questions[i] + " ");
            q.checkAnswer(sc.nextLine().trim(), answers[i]);
        }
        System.out.println();
        System.out.println("Final score: " + Quiz.score + "/" + q.TOTAL_QUESTIONS);
    }
}
