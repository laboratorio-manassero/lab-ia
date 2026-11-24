# Capítulo 4: La Clase Hermite-Biehler y la Simetría de la Función Xi

## 4.1 Estructura Entera y Ecuación Funcional de Xi
Definimos la función Xi completada de Riemann $\xi(s)$ para $s \in \mathbb{C}$ mediante el producto entero holomorfo en todo el plano complejo:
$$\xi(s) := \frac{1}{2} s (s - 1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s).$$

### Definición 4.1 (Espacio Hermite-Biehler y Transformación a la Línea Crítica)
Una función entera $E: \mathbb{C} \to \mathbb{C}$ pertenece a la clase Hermite-Biehler, denotada por $\mathcal{HB}$, si satisface la desigualdad $|E(z)| > |E(\bar{z})|$ para todo $z$ en el semiplano superior $\mathbb{C}^+ = \{ z \in \mathbb{C} \mid \operatorname{Im}(z) > 0 \}$. Mediante la reparametrización espectral $s = \frac{1}{2} + iz$, definimos las funciones enteras $A(z)$ y $B(z)$ como las partes simétrica y antisimétrica de la estructura sobre la línea crítica:
$$A(z) := \xi\left(\frac{1}{2} + iz\right), \quad B(z) := -\xi'\left(\frac{1}{2} + iz\right).$$

### Lema 4.1 (Simetría Hermitiana y Realidad Espectral de $A(z)$)
La función entera $A(z) = \xi(1/2 + iz)$ es de orden de crecimiento 1, satisface la simetría $A(z) = \overline{A(\bar{z})}$ para todo $z \in \mathbb{C}$, y es restrictivamente real sobre el eje real $\mathbb{R}$.

#### Demostración
Puesto que la función $\xi(s)$ satisface la ecuación funcional clásica $\xi(s) = \xi(1-s)$, evaluamos en la variable trasladada $s = 1/2 + iz$:
$$\xi\left(\frac{1}{2} + iz\right) = \xi\left(1 - \left(\frac{1}{2} + iz\right)\right) = \xi\left(\frac{1}{2} - iz\right).$$
De la definición de $A(z)$, esto establece la paridad exacta $A(z) = A(-z)$.

Por otra parte, a partir de la representación en serie de Dirichlet de $\zeta(s)$ para $\operatorname{Re}(s) > 1$ y del principio de simetría de Schwarz aplicado a la función Gamma de Euler $\overline{\Gamma(w)} = \Gamma(\bar{w})$, se deduce que $\overline{\xi(s)} = \xi(\bar{s})$ para todo $s \in \mathbb{C}$. Evaluando en $s = 1/2 + iz$:
$$\overline{A(z)} = \overline{\xi\left(\frac{1}{2} + iz\right)} = \xi\left(\overline{\frac{1}{2} + iz}\right) = \xi\left(\frac{1}{2} - i\bar{z}\right) = A(\bar{z}).$$
En particular, restringiendo el dominio al eje real $x = \operatorname{Re}(z) \in \mathbb{R}$ donde $\bar{x} = x$, obtenemos la relación $\overline{A(x)} = A(x)$, demostrando que $A(x) \in \mathbb{R}$ para todo $x \in \mathbb{R}$. Finalmente, la estimación asintótica de Stirling para $\Gamma(s/2)$ establece que el orden de crecimiento de $A(z)$ es exactamente 1. ◼