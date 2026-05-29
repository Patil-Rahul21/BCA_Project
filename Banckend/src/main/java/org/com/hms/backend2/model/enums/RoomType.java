// model/enums/RoomType.java
package org.com.hms.backend2.model.enums;

public enum RoomType {
    STANDARD("Standard Room", 100),
    DELUXE("Deluxe Room", 200),
    SUITE("Suite", 350),
    PRESIDENTIAL("Presidential Suite", 500);

    private final String displayName;
    private final double basePrice;

    RoomType(String displayName, double basePrice) {
        this.displayName = displayName;
        this.basePrice = basePrice;
    }

    public String getDisplayName() { return displayName; }
    public double getBasePrice() { return basePrice; }
}
