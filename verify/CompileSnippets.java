import java.io.*;
import java.nio.file.*;
import java.util.*;
import javax.tools.*;

// Compiles every Java Mastery snippet in one JVM for verify/jm.js (one javac process per snippet was slow).
// Usage: java --add-modules jdk.zipfs verify/CompileSnippets.java <folder>   (--release needs zipfs)
// Each sub-folder holds one .java file. Classes go next to it, javac's messages to <sub>/javac.txt,
// and javac's exit code to <sub>/javac.code. jm.js decides what counts as a failure.
public class CompileSnippets {
    public static void main(String[] args) throws Exception {
        JavaCompiler javac = ToolProvider.getSystemJavaCompiler();
        List<Path> dirs = new ArrayList<>();
        try (DirectoryStream<Path> ds = Files.newDirectoryStream(Path.of(args[0]))) { ds.forEach(dirs::add); }
        dirs.parallelStream().forEach(dir -> {
            try {
                String src;
                try (DirectoryStream<Path> ds = Files.newDirectoryStream(dir, "*.java")) { src = ds.iterator().next().toString(); }
                ByteArrayOutputStream log = new ByteArrayOutputStream();
                int code = javac.run(null, log, log, "--release", "21", "-Xlint:none", "-nowarn", "-d", dir.toString(), src);
                Files.write(dir.resolve("javac.txt"), log.toByteArray());
                Files.writeString(dir.resolve("javac.code"), String.valueOf(code));
            } catch (IOException e) {
                throw new UncheckedIOException(e);
            }
        });
    }
}
