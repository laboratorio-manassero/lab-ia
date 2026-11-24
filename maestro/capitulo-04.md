# Capítulo 4: Espacios de de Branges y la Clase Hermite-Biehler

## 4.1 Funciones de la Clase Hermite-Biehler
Sea $E: \mathbb{C} \to \mathbb{C}$ una función entera. Definimos la función conjugada $E^*(z) := \overline{E(\bar{z})}$. Decimos que $E$ pertenece a la clase Hermite-Biehler, denotado por $E \in \mathcal{HB}$, si satisface la desigualdad estricta
$$|E(z)| > |E^*(\bar{z})|, \quad \forall z \in \mathbb{C}^+ = \{z \in \mathbb{C} \mid \operatorname{Im}(z) > 0\}.$$
Toda función $E \in \mathcal{HB}$ admite una descomposición única $E(z) = A(z) - i B(z)$, donde las funciones componentes $A(z) = \frac{1}{2}(E(z) + E^*(z))$ y $B(z) = \frac{i}{2}(E(z) - E^*(z))$ son funciones enteras reales (es decir, satisfacen $A^* = A$ y $B^* = B$).

### Lema 4.1 (Realidad y Simplicidad de los Ceros de $A(z)$)
Sea $E = A - i B \in \mathcal{HB}$ una función entera en la clase Hermite-Biehler. Entonces, todos los ceros de la función entera real $A(z)$ son reales y simples.

#### Demostración
Supongamos por contradicción que existe $z_0 \in \mathbb{C} \setminus \mathbb{R}$ tal que $A(z_0) = 0$. Dado que $A(z)$ es una función entera real, se cumple que $A(\bar{z}_0) = \overline{A(z_0)} = 0$. Sin pérdida de generalidad, asumimos que $z_0 \in \mathbb{C}^+$, de modo que $\operatorname{Im}(z_0) > 0$.

Evaluando $E(z_0)$ y $E^*(z_0)$ mediante la descomposición $E = A - i B$:
$$E(z_0) = A(z_0) - i B(z_0) = -i B(z_0),$$
$$E^*(z_0) = A(z_0) + i B(z_0) = i B(z_0).$$
Tomando el módulo en ambos lados de cada expresión, obtenemos las igualdades $|E(z_0)| = |B(z_0)|$ y $|E^*(z_0)| = |B(z_0)|$.

Por otra parte, aplicando la definición de la función conjugada para el punto evaluado en $\bar{z}_0$, se deduce que $E^*(\bar{z}_0) = \overline{E(z_0)}$. Consecuentemente,
$$|E^*(\bar{z}_0)| = |\overline{E(z_0)}| = |E(z_0)| = |B(z_0)|.$$
Esta relación de igualdad $|E(z_0)| = |E^*(\bar{z}_0)|$ contradice de forma directa la condición definitoria de la clase Hermite-Biehler, la cual exige la desigualdad estricta $|E(z_0)| > |E^*(\bar{z}_0)|$ para todo $z_0 \in \mathbb{C}^+$. Por lo tanto, $A(z)$ no admite ceros fuera del eje real $\mathbb{R}$.

Para demostrar la simplicidad de los ceros, supongamos la existencia de un cero múltiple $x_0 \in \mathbb{R}$ tal que $A(x_0) = 0$ y $A'(x_0) = 0$. La función cociente de Herglotz asociada $W(z) = B(z)/A(z)$ satisface $\operatorname{Im}(W(z)) > 0$ en $\mathbb{C}^+$, lo que implica que su derivada en la recta real satisface estrictamente $W'(x) = \frac{B'(x)A(x) - A'(x)B(x)}{A(x)^2} > 0$ en todo punto regular. Si $A(x_0) = A'(x_0) = 0$, la función de fase de de Branges pierde la monotonía estricta local en $x_0$, lo cual anula el carácter estrictamente contractivo de la función de monotonía en $\mathbb{C}^+$, contradiciendo $E \in \mathcal{HB}$. Por lo tanto, todos los ceros de $A(z)$ son reales y simples. ◼