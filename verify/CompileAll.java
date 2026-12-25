import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.util.stream.*;
import javax.tools.*;

// Compiles many independent programs in one JVM, because starting javac once per program is what made run.sh slow.
// Usage: java verify/CompileAll.java <outDir> <programDir>...
// Classes go to <outDir>/<programDir>; exit code 1 if any program failed (its errors are printed).
public class CompileAll {
    public static void main(String[] args) throws Exception {
        JavaCompiler javac = ToolProvider.getSystemJavaCompiler();
        Path out = Path.of(args[0]);
        List<String> failed = Collections.synchronizedList(new ArrayList<>());
        Arrays.stream(args).skip(1).parallel().forEach(dir -> {
            try {
                Path target = Files.createDirectories(out.resolve(dir));
                List<String> opts = new ArrayList<>(List.of("-d", target.toString()));
                try (Stream<Path> files = Files.list(Path.of(dir))) {
                    files.map(Path::toString).filter(f -> f.endsWith(".java")).sorted().forEach(opts::add);
                }
                ByteArrayOutputStream log = new ByteArrayOutputStream();
                if (javac.run(null, log, log, opts.toArray(new String[0])) != 0) {
                    failed.add(dir);
                    System.out.println("COMPILE ERROR in " + dir + "\n" + log);
                }
            } catch (IOException e) {
                throw new UncheckedIOException(e);
            }
        });
        System.exit(failed.isEmpty() ? 0 : 1);
    }
}
