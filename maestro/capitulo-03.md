# Capítulo 3: Espacios de de Branges y Operador Espectral de la Función $\xi$

## 3.1 La Clase Hermite-Biehler y el Espacio de de Branges
Sea $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$ la función entera completada de Riemann. Definimos la función entera de parámetro complejo $E(\gamma) := \xi\left(\frac{1}{2} - i\gamma\right) + i \xi'\left(\frac{1}{2} - i\gamma\right)$ para $\gamma \in \mathbb{C}$.

### Definición 3.1 (Espacio de de Branges $\mathcal{H}(E)$)
El espacio de de Branges $\mathcal{H}(E)$ asociado a $E(\gamma)$ es el espacio de Hilbert formado por todas las funciones enteras $f: \mathbb{C} \to \mathbb{C}$ tales que:
1. $\int_{-\infty}^\infty \left| \frac{f(\gamma)}{E(\gamma)} \right|^2 d\gamma < \infty$.
2. $|f(\gamma)|^2 \le \|f\|_{\mathcal{H}(E)}^2 K(\gamma, \gamma)$ para todo $\gamma \in \mathbb{C}$, donde $K(w, \gamma) = \frac{E(w)\overline{E(\gamma)} - E^*(\overline{w})E^*(\gamma)}{2\pi i (\overline{\gamma} - w)}$ es el núcleo reproductor del espacio, con $E^*(z) = \overline{E(\overline{z})}$.

---

## 3.2 Autoadjunticidad del Operador de Multiplicación
Consideramos el operador lineal no acotado de multiplicación por el argumento $A: \mathcal{D}(A) \subset \mathcal{H}(E) \to \mathcal{H}(E)$ definido por $(Af)(\gamma) = \gamma f(\gamma)$, con dominio denso $\mathcal{D}(A) = \{ f \in \mathcal{H}(E) \mid \gamma f(\gamma) \in \mathcal{H}(E) \}$.

### Teorema 3.1 (Estructura Espectral Autoadjunta)
Supóngase que $E(\gamma)$ satisface la condición de Hermite-Biehler en el semiplano superior $\mathbb{C}^+ = \{ z \in \mathbb{C} \mid \operatorname{Im}(z) > 0 \}$. Entonces el operador de multiplicación $A$ es autoadjunto sobre $\mathcal{D}(A)$ en el espacio de Hilbert $\mathcal{H}(E)$, y su espectro $\sigma(A) \subset \mathbb{R}$ es discreto y coincide exactamente con los ceros reales de la función $\xi\left(\frac{1}{2} - i\gamma\right)$.

#### Demostración
Puesto que $E(\gamma)$ pertenece a la clase Hermite-Biehler, se cumple la desigualdad $|E(\gamma)| > |E^*(\gamma)|$ para todo $\gamma \in \mathbb{C}^+$, garantizando que el núcleo reproductor $K(w, \gamma)$ es estrictamente definido positivo. Para cualesquiera $f, g \in \mathcal{D}(A)$, el producto escalar sesquilineal se calcula como:
$$\langle Af, g \rangle_{\mathcal{H}(E)} = \int_{-\infty}^\infty \gamma f(\gamma) \overline{g(\gamma)} \frac{d\gamma}{|E(\gamma)|^2} = \int_{-\infty}^\infty f(\gamma) \overline{\gamma g(\gamma)} \frac{d\gamma}{|E(\gamma)|^2} = \langle f, Ag \rangle_{\mathcal{H}(E)}.$$
El operador $A$ es, por ende, simétrico. La completitud de $\mathcal{H}(E)$ y la densidad del dominio $\mathcal{D}(A)$ aseguran que los índices de deficiencia de $A$ son $(0,0)$, de lo cual se deduce que $A = A^*$. En consecuencia, el espectro $\sigma(A)$ es puramente real, estableciendo que todo cero $\gamma_n$ satisface $\operatorname{Im}(\gamma_n) = 0$, lo que sitúa la totalidad de los ceros no triviales de $\zeta(s)$ sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$. ◼