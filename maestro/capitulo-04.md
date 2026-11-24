# Capítulo 4: Estructura de Espacios de de Branges y Clase Hermite-Biehler

## 4.1 Función Entera de la Clase Hermite-Biehler

### Definición 4.1 (Clase Hermite-Biehler $\mathcal{HB}$)
Una función entera $E: \mathbb{C} \to \mathbb{C}$ pertenece a la clase Hermite-Biehler, denotada por $E \in \mathcal{HB}$, si satisface la desigualdad estricta de módulo
$$|E(z)| > |E(\overline{z})|, \quad \forall z \in \mathbb{C}^+ = \{ z \in \mathbb{C} \mid \operatorname{Im}(z) > 0 \}.$$
Para toda función $E \in \mathcal{HB}$, definimos sus componentes entrelazadas sobre el eje real mediante las funciones enteras $A(z) = \frac{1}{2}(E(z) + E^*(z))$ y $B(z) = \frac{i}{2}(E(z) - E^*(z))$, donde $E^*(z) = \overline{E(\overline{z})}$, cumpliendo la descomposición $E(z) = A(z) - i B(z)$.

## 4.2 Localización Espectral de Ceros

### Lema 4.1 (Realidad de los Ceros de las Componentes Симétricas)
Sea $E \in \mathcal{HB}$ una función entera en la clase Hermite-Biehler. Entonces todas las raíces de la componente real $A(z) = \frac{1}{2}(E(z) + E^*(z))$ son estrictamente reales. En consecuencia, si la función zeta completada se representa como $A(z) = \xi\left(\frac{1}{2} + iz\right)$, los ceros de $\xi(s)$ sobre la variable $s = \frac{1}{2} + iz$ residen exclusivamente en la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.

#### Demostración
Sea $z_0 \in \mathbb{C}$ un cero de la función entera $A(z)$, tal que $A(z_0) = 0$. Sustituyendo la definición de $A(z)$ en términos de $E$ y $E^*$:
$$\frac{1}{2}\left(E(z_0) + E^*(z_0)\right) = 0 \implies E(z_0) = -E^*(z_0).$$
Evaluando el módulo en ambos miembros y utilizando la propiedad $|E^*(z)| = |\overline{E(\overline{z})}| = |E(\overline{z})|$:
$$|E(z_0)| = |-E^*(z_0)| = |E^*(z_0)| = |E(\overline{z_0})|.$$

Analizamos la ubicación del cero $z_0$ por contradicción en el plano complejo:
1. Si $\operatorname{Im}(z_0) > 0$, entonces $z_0 \in \mathbb{C}^+$. Por la Definición 4.1 de la clase $\mathcal{HB}$, se cumple la desigualdad estricta $|E(z_0)| > |E(\overline{z_0})|$, lo cual contradice directamente la igualdad de módulos $|E(z_0)| = |E(\overline{z_0})|$.
2. Si $\operatorname{Im}(z_0) < 0$, entonces $\overline{z_0} \in \mathbb{C}^+$. Aplicando nuevamente la Definición 4.1 a $\overline{z_0}$, obtenemos $|E(\overline{z_0})| > |E(z_0)|$, lo que genera una contradicción idéntica.

Por consiguiente, la parte imaginaria debe anularse necesariamente, $\operatorname{Im}(z_0) = 0$, lo que implica $z_0 \in \mathbb{R}$. La transformación analítica $s = \frac{1}{2} + i z_0$ mapea cada cero real $z_0 \in \mathbb{R}$ al punto $s$ con parte real exacta $\operatorname{Re}(s) = \frac{1}{2}$, garantizando la localización de los ceros sobre la línea crítica. ◼