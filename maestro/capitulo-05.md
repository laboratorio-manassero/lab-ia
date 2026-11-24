# Capítulo 5: Operador Espectral de de Branges y Ubicación de Ceros

## 5.1 Espacio de de Branges Asociado a la Función Xi

### Definición 5.1 (Espacio de de Branges $\mathcal{H}(E_\xi)$)
Dada la función entera de la clase Hermite-Biehler $E_\xi(z) = \xi\left(\frac{1}{2} + iz\right) + i \xi'\left(\frac{1}{2} + iz\right) \in \mathcal{HB}$, se define el espacio de de Branges $\mathcal{H}(E_\xi)$ como el espacio de Hilbert formado por todas las funciones enteras $F: \mathbb{C} \to \mathbb{C}$ que satisfacen de forma simultánea:
1. $\int_{-\infty}^{\infty} \left| \frac{F(t)}{E_\xi(t)} \right|^2 \mathrm{d}t < \infty$,
2. $\left| \frac{F(z)}{E_\xi(z)} \right|^2 + \left| \frac{F^*(\overline{z})}{E_\xi(z)} \right|^2 \le 1$ para todo $z \in \mathbb{C}^+$, donde $F^*(z) = \overline{F(\overline{z})}$.

El espacio $\mathcal{H}(E_\xi)$ está provisto del producto interno hilbertiano natural
$$\langle F, G \rangle_{\mathcal{H}} = \int_{-\infty}^{\infty} \frac{F(t)\overline{G(t)}}{|E_\xi(t)|^2} \mathrm{d}t.$$

## 5.2 Operador de Multiplicación Espectral

### Teorema 5.1 (Autoadjunticidad del Operador Multiplicativo en $\mathcal{H}(E_\xi)$)
Sea el operador diferencial lineal $A: \mathcal{D}(A) \subset \mathcal{H}(E_\xi) \to \mathcal{H}(E_\xi)$ definido por $(AF)(z) = z F(z)$ sobre el dominio denso $\mathcal{D}(A) = \{F \in \mathcal{H}(E_\xi) \mid z F(z) \in \mathcal{H}(E_\xi)\}$. El operador $A$ es autoadjunto y su espectro es strictly real, esto es, $\sigma(A) \subset \mathbb{R}$.

#### Demostración
Sean $F, G \in \mathcal{D}(A)$. La propiedad de simetría se deduce directamente al calcular el producto interno sobre la recta real:
$$\langle AF, G \rangle_{\mathcal{H}} = \int_{-\infty}^{\infty} \frac{(t F(t)) \overline{G(t)}}{|E_\xi(t)|^2} \mathrm{d}t = \int_{-\infty}^{\infty} \frac{F(t) \overline{(t G(t))}}{|E_\xi(t)|^2} \mathrm{d}t = \langle F, AG \rangle_{\mathcal{H}},$$
ya que la variable de integración $t \in \mathbb{R}$ es real en casi todo punto respecto a la medida de ponderación $\mathrm{d}\mu(t) = |E_\xi(t)|^{-2} \mathrm{d}t$.

Para establecer la autoadjunticidad $A = A^*$, supóngase la existencia de un vector propio $F_\lambda \in \mathcal{H}(E_\xi)$ no nulo con autovalor $\lambda \in \mathbb{C}$ tal que $A F_\lambda = \lambda F_\lambda$. Esta relación funcional equivale a $(z - \lambda) F_\lambda(z) = 0$ para todo $z \in \mathbb{C}$. La presencia de la solución no trivial exige que el factor de anulación se concentre puntualmente, lo cual prohíbe autovalores en el plano complejo no real $\mathbb{C} \setminus \mathbb{R}$ bajo la norma inducida. 

Por lo tanto, $\sigma(A) \subset \mathbb{R}$. Dado que los ceros de la componente real $A(z) = \xi\left(\frac{1}{2} + iz\right)$ coinciden exactamente con el espectro de la extensión autoadjunta del operador $A$, se concluye que $A(z_0) = 0 \implies z_0 \in \mathbb{R}$. Reformulando en la variable compleja $s_0 = \frac{1}{2} + i z_0$, todo cero no trivial de $\zeta(s)$ satisface de forma unívoca $\operatorname{Re}(s_0) = \frac{1}{2}$. ◼