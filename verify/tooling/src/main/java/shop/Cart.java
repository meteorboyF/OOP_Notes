package shop;

import java.util.LinkedHashMap;
import java.util.Map;

public class Cart {
    private record Line(int cents, int quantity) { }
    private final Map<String, Line> lines = new LinkedHashMap<>();

    public void add(String item, int cents, int quantity) {
        if (cents < 0 || quantity < 1) throw new IllegalArgumentException("bad price or quantity");
        lines.merge(item, new Line(cents, quantity), (a, b) -> new Line(b.cents(), a.quantity() + b.quantity()));
    }

    public int totalCents() {
        int sum = 0;
        for (Line l : lines.values()) sum += l.cents() * l.quantity();
        return sum >= 10_000 ? sum - sum / 10 : sum;          // 10% off from 100.00
    }

    public boolean isEmpty() { return lines.isEmpty(); }
}
